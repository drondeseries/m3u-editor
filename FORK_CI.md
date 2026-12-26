# Fork workflow commands

Run these from a checkout with GitHub CLI authenticated to `drondeseries/m3u-editor`.

## Test

```sh
gh workflow run fork-test.yml -R drondeseries/m3u-editor -f ref=master -f packages=php -f run='' -f race=false -f postgres=false -f web=true -f sdk=false
```

## Build without publishing

```sh
gh workflow run fork-build.yml -R drondeseries/m3u-editor -f ref=master -f tag=manual-check -f version=fork -f push=false
```

## CI dispatch

```sh
gh workflow run ci.yml -R drondeseries/m3u-editor --ref master -f ref=master
```

## Watch and inspect a run

```sh
run_id=$(gh run list -R drondeseries/m3u-editor --workflow fork-test.yml --limit 1 --json databaseId --jq '.[0].databaseId')
gh run watch "$run_id" -R drondeseries/m3u-editor --exit-status
gh run view "$run_id" -R drondeseries/m3u-editor --log-failed
```
