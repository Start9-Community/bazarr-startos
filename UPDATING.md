# Updating Bazarr

## Determining the upstream version

Upstream is the LinuxServer image `lscr.io/linuxserver/bazarr`, pinned at `images.bazarr.source.dockerTag` in `startos/manifest/index.ts`.

LinuxServer tags stable builds `v<bazarr version>-ls<build>`; `development-*` tags track Bazarr betas and are not stable. List stable releases in publication order:

```bash
gh api 'repos/linuxserver/docker-bazarr/releases?per_page=100' --jq '.[] | select(.draft == false and .prerelease == false) | select(.tag_name | test("^v[0-9]+\\.[0-9]+\\.[0-9]+-ls[0-9]+$")) | [.published_at, .tag_name] | @tsv'
```

Confirm the tag ships both architectures before pinning it:

```bash
docker manifest inspect lscr.io/linuxserver/bazarr:<tag> | jq -r '.manifests[].platform.architecture'
```

## Applying the bump

Set `images.bazarr.source.dockerTag` in `startos/manifest/index.ts` to the full LinuxServer tag, including the leading `v` and `-ls` build suffix.
