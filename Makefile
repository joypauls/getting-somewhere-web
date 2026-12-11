.PHONY: install dev check build serve clean

install:
	npm install

dev:
	npm run dev

check:
	npm run check

build:
	npm run build

serve: build
	npm run preview

clean:
	rm -rf dist .astro
