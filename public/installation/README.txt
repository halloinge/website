Hallo Inge installation files

Clone https://github.com/halloinge/halloinge and use its root as the build context.
These files are a convenience copy of the device app deployment configuration.

Dokploy uses docker-compose.dokploy.yml with the web service on port 3000.
For Coolify, build the root Dockerfile and expose port 3000.
Supply your own runtime values from omat.env.example through your platform.
Set an HTTPS domain and check /healthz after deployment.

For an installation including the companion app and API see
https://github.com/halloinge/halloinge/blob/main/docs/dokploy.md
