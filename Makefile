.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1949 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1949 demo
grafico:
	./bin/ara1949 grafico assets/grafico.svg
serve:
	./bin/ara1949 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1949 grafico /tmp/ara1949-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1949-grafico-check.svg
	./bin/ara1949 demo > /dev/null
	./bin/ara1949 plan exemplo/plan.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
