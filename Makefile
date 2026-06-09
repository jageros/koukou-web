.DEFAULT_GOAL := help

REGISTRY_URL := registry.cn-guangzhou.aliyuncs.com/jageros
SERVICE_NAME := finc-web

REMOTE_DIR := /dkroot/service/web
COMPOSE_FILE ?= docker-compose.yml
ENV_FILE ?= .env

PROD_DEPLOY_IP := 43.135.51.230
TEST_DEPLOY_IP := 43.134.117.162

PROD_DOCKERFILE := Dockerfile
TEST_DOCKERFILE := Dockerfile.test

TAG_DATE ?= $(shell date +%Y.%m.%d)
TAG_DATE_RE := $(subst .,\.,$(TAG_DATE))

# 当前 commit 必须正好打了 tag
# 正式服示例：v2026.06.02.1
# 测试服示例：v2026.06.02.2-beta.1
TAG := $(shell git describe --tags --exact-match 2>/dev/null)

IMAGE := $(REGISTRY_URL)/$(SERVICE_NAME):$(TAG)

# 正式服版本号格式：v2026.06.02.1
PROD_VERSION_PATTERN := ^v[0-9]{4}\.(0[1-9]|1[0-2])\.(0[1-9]|[12][0-9]|3[01])\.[0-9]+$

# 测试服版本号格式：v2026.06.02.2-beta.1
TEST_VERSION_PATTERN := ^v[0-9]{4}\.(0[1-9]|1[0-2])\.(0[1-9]|[12][0-9]|3[01])\.[0-9]+-beta\.[0-9]+$

.PHONY: help \
	prod-tag test-tag \
	prod prod-img prod-push prod-update check-prod-tag \
	test test-img test-push test-update check-test-tag

help:
	@echo "Usage:"
	@echo "  make prod-tag       同步远端 tags，并自动创建当天正式服下一个 tag，例如：v2026.06.02.1"
	@echo "  make prod-img       打包正式服镜像，tag 格式：v2026.06.02.1"
	@echo "  make prod-push      推送正式服镜像"
	@echo "  make prod-update    更新正式服 .env 中的 IMAGE_TAG，并执行 docker compose pull/up"
	@echo "  make prod           打包、推送、更新正式服"
	@echo ""
	@echo "  make test-tag       同步远端 tags，并自动创建当天测试服下一个 tag，例如：v2026.06.02.2-beta.1"
	@echo "  make test-img       打包测试服镜像，tag 格式：v2026.06.02.2-beta.1"
	@echo "  make test-push      推送测试服镜像"
	@echo "  make test-update    更新测试服 .env 中的 IMAGE_TAG，并执行 docker compose pull/up"
	@echo "  make test           打包、推送、更新测试服"

prod-tag:
	@git fetch --tags
	@next_no=$$(git tag --list "v$(TAG_DATE).*" | \
		grep -E '^v$(TAG_DATE_RE)\.[0-9]+$$' | \
		sed -E 's/^v$(TAG_DATE_RE)\.([0-9]+)$$/\1/' | \
		sort -n | \
		tail -1); \
	next_no=$${next_no:-0}; \
	next_no=$$((next_no + 1)); \
	next_tag="v$(TAG_DATE).$$next_no"; \
	if git rev-parse "$$next_tag" >/dev/null 2>&1; then \
		echo "ERROR: tag 已存在：$$next_tag"; \
		exit 1; \
	fi; \
	git tag "$$next_tag"; \
	echo "Created prod tag: $$next_tag"

test-tag:
	@git fetch --tags
	@prod_no=$$(git tag --list "v$(TAG_DATE).*" | \
		grep -E '^v$(TAG_DATE_RE)\.[0-9]+$$' | \
		sed -E 's/^v$(TAG_DATE_RE)\.([0-9]+)$$/\1/' | \
		sort -n | \
		tail -1); \
	prod_no=$${prod_no:-0}; \
	test_no=$$((prod_no + 1)); \
	beta_no=$$(git tag --list "v$(TAG_DATE).$$test_no-beta.*" | \
		grep -E '^v$(TAG_DATE_RE)\.'"$$test_no"'-beta\.[0-9]+$$' | \
		sed -E 's/^v$(TAG_DATE_RE)\.'"$$test_no"'-beta\.([0-9]+)$$/\1/' | \
		sort -n | \
		tail -1); \
	beta_no=$${beta_no:-0}; \
	beta_no=$$((beta_no + 1)); \
	next_tag="v$(TAG_DATE).$$test_no-beta.$$beta_no"; \
	if git rev-parse "$$next_tag" >/dev/null 2>&1; then \
		echo "ERROR: tag 已存在：$$next_tag"; \
		exit 1; \
	fi; \
	git tag "$$next_tag"; \
	echo "Created test tag: $$next_tag"

check-prod-tag:
	@if [ -z "$(TAG)" ]; then \
		echo "ERROR: 当前 commit 没有 Git tag，请先创建正式服版本号，例如：git tag v2026.06.02.1"; \
		exit 1; \
	fi
	@if ! printf '%s\n' "$(TAG)" | grep -Eq '$(PROD_VERSION_PATTERN)'; then \
		echo "ERROR: 正式服 tag 格式不合法：$(TAG)"; \
		echo "要求格式：v2026.06.02.1"; \
		exit 1; \
	fi

check-test-tag:
	@if [ -z "$(TAG)" ]; then \
		echo "ERROR: 当前 commit 没有 Git tag，请先创建测试服版本号，例如：git tag v2026.06.02.2-beta.1"; \
		exit 1; \
	fi
	@if ! printf '%s\n' "$(TAG)" | grep -Eq '$(TEST_VERSION_PATTERN)'; then \
		echo "ERROR: 测试服 tag 格式不合法：$(TAG)"; \
		echo "要求格式：v2026.06.02.2-beta.1"; \
		exit 1; \
	fi

# =========================
# 正式服
# =========================

prod-img: check-prod-tag
	@echo "Build prod image: $(IMAGE)"
	docker build -f $(PROD_DOCKERFILE) --platform=linux/amd64 -t $(IMAGE) .

prod-push: check-prod-tag
	@echo "Push prod image: $(IMAGE)"
	docker push $(IMAGE)

prod-update: check-prod-tag
	@echo "Deploy prod image: $(IMAGE) -> $(PROD_DEPLOY_IP)"
	@ssh root@$(PROD_DEPLOY_IP) "cd $(REMOTE_DIR) && \
		if [ ! -f $(ENV_FILE) ]; then \
			echo 'ERROR: $(REMOTE_DIR)/$(ENV_FILE) 不存在'; \
			exit 1; \
		fi && \
		if ! grep -Eq '^[[:space:]]*IMAGE_TAG[[:space:]]*=' $(ENV_FILE); then \
			echo 'ERROR: $(REMOTE_DIR)/$(ENV_FILE) 中未找到 IMAGE_TAG 配置'; \
			exit 1; \
		fi && \
		sed -i -E 's#^[[:space:]]*IMAGE_TAG[[:space:]]*=.*#IMAGE_TAG=$(TAG)#' $(ENV_FILE) && \
		grep -Fxq 'IMAGE_TAG=$(TAG)' $(ENV_FILE) && \
		docker compose -f $(COMPOSE_FILE) pull $(SERVICE_NAME) && \
		docker compose -f $(COMPOSE_FILE) up -d $(SERVICE_NAME)"

prod:
	$(MAKE) prod-img
	$(MAKE) prod-push
	$(MAKE) prod-update

# =========================
# 测试服
# =========================

test-img: check-test-tag
	@echo "Build test image: $(IMAGE)"
	docker build -f $(TEST_DOCKERFILE) --platform=linux/amd64 -t $(IMAGE) .

test-push: check-test-tag
	@echo "Push test image: $(IMAGE)"
	docker push $(IMAGE)

test-update: check-test-tag
	@echo "Deploy test image: $(IMAGE) -> $(TEST_DEPLOY_IP)"
	@ssh root@$(TEST_DEPLOY_IP) "cd $(REMOTE_DIR) && \
		if [ ! -f $(ENV_FILE) ]; then \
			echo 'ERROR: $(REMOTE_DIR)/$(ENV_FILE) 不存在'; \
			exit 1; \
		fi && \
		if ! grep -Eq '^[[:space:]]*IMAGE_TAG[[:space:]]*=' $(ENV_FILE); then \
			echo 'ERROR: $(REMOTE_DIR)/$(ENV_FILE) 中未找到 IMAGE_TAG 配置'; \
			exit 1; \
		fi && \
		sed -i -E 's#^[[:space:]]*IMAGE_TAG[[:space:]]*=.*#IMAGE_TAG=$(TAG)#' $(ENV_FILE) && \
		grep -Fxq 'IMAGE_TAG=$(TAG)' $(ENV_FILE) && \
		docker compose -f $(COMPOSE_FILE) pull $(SERVICE_NAME) && \
		docker compose -f $(COMPOSE_FILE) up -d $(SERVICE_NAME)"

test:
	$(MAKE) test-img
	$(MAKE) test-push
	$(MAKE) test-update
