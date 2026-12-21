# Publish on GitHub Pages and connect mwasfi.com

## GitHub Pages

1. Create a GitHub repository named `mwasfi-portfolio` under the `M-STRONG` account. A public repository works with GitHub Pages on the free plan.
2. Push this folder's files to the repository root on the `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Set the custom domain to `mwasfi.com`. The repository includes a root `CNAME` file for this domain.
5. After DNS resolves and the certificate is ready, enable **Enforce HTTPS**.

## Hostinger DNS

In **Hostinger → Domains → DNS / Nameservers**, add these records for the apex domain:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `M-STRONG.github.io` |

Remove only conflicting old web A/AAAA records for `@` and a conflicting `www` record. Keep email MX, TXT and other records intact. DNS changes can take time to propagate. GitHub Pages can then issue HTTPS and redirect the alternate hostname to the configured canonical domain.

The domain's authoritative nameservers determine where DNS must be edited. If they are not Hostinger nameservers, make these changes at the active DNS provider instead.
