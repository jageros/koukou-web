all: push
.PHONY: push
push:
	pnpm run build
	tar zvcf dist.tar.gz dist
	scp -P 18022 dist.tar.gz root@159.75.123.208:/data/dkroot/nginx/wwwroot/
	rm -rf dist.tar.gz dist
	ssh root@159.75.123.208 -p 18022 "cd /data/dkroot/nginx/wwwroot/ && tar zvxf dist.tar.gz && rm -rf fin.hawtech.cn dist.tar.gz && mv dist fin.hawtech.cn"
