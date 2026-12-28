.PHONY: help install dev build preview

help:
	@printf '%s\n' 'make install  Install locked dependencies' 'make dev      Start the development server' 'make build    Type-check and build for production' 'make preview  Serve the production build'

install:
	pnpm install --frozen-lockfile

dev:
	pnpm run dev

build:
	pnpm run build

preview:
	pnpm run preview
