# Referencias

Fuentes usadas en la presentación. Las URLs se comprobaron en diciembre de 2026.

## Historia marítima

- Levinson, M. *The Box: How the Shipping Container Made the World Smaller and the World Economy Bigger*. Princeton University Press (1.ª ed. 2006; 2.ª ed. 2016).
  https://press.princeton.edu/books/paperback/9780691170817/the-box
  - Cap. 2: carga fraccionada (break-bulk) y costes portuarios.
  - Cap. 3: McLean, Pan-Atlantic, viaje del *Ideal X* y estimación de costes de carga (5,83 USD/t frente a < 0,16 USD/t, 1956).
  - Cap. 7: estandarización de medidas e ISO.
- Levinson, M. (2017). Artículo en *Smithsonian Magazine*: 26/04/1956, 58 cajas de aluminio, Newark → Houston en cinco días.
  https://www.smithsonianmag.com/innovation/shipping-container-idea-before-time-180963730/
- North Carolina Department of Natural and Cultural Resources (2016). *Malcolm McLean, Containerization Innovator* (anécdota de 1937).
  https://www.dncr.nc.gov/blog/2016/04/26/malcolm-mclean-containerization-innovator
- ISO/TC 104 *Freight containers*, fecha de creación: 1961.
  https://www.iso.org/committee/51156.html

## Tecnología de contenedores

- chroot(2), FreeBSD Manual Pages. HISTORY: apareció en Version 7 AT&T UNIX.
  https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=2
- jail(8), FreeBSD Manual Pages. HISTORY: apareció en FreeBSD 4.0 (2000).
  https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8
- FreeBSD Handbook, *Jails and Containers*. https://docs.freebsd.org/en/books/handbook/jails/
- Price, D. y Tucker, A. (2004). *Solaris Zones: Operating System Support for Consolidating Commercial Workloads*. USENIX LISA '04.
  https://www.usenix.org/legacy/event/lisa04/tech/full_papers/price/price.pdf
- namespaces(7), Linux man-pages. https://man7.org/linux/man-pages/man7/namespaces.7.html
- cgroups(7), Linux man-pages. https://man7.org/linux/man-pages/man7/cgroups.7.html
- Control Group v2, documentación del kernel Linux. https://docs.kernel.org/admin-guide/cgroup-v2.html
- Kerrisk, M. (2013). *Namespaces in operation, part 1*. LWN.net. https://lwn.net/Articles/531114/
- LXC: introducción. https://linuxcontainers.org/lxc/introduction/

## Docker

- Hykes, S. (2013). *The future of Linux Containers*, PyCon US 2013 (charla relámpago). https://www.youtube.com/watch?v=wW9CAH9nSLs
- Docker blog (2014). *Docker 0.9: introducing execution drivers and libcontainer*.
  https://www.docker.com/blog/docker-0-9-introducing-execution-drivers-and-libcontainer/
- Docker overview. https://docs.docker.com/get-started/docker-overview/
- Dockerfile reference. https://docs.docker.com/reference/dockerfile/
- docker image build. https://docs.docker.com/reference/cli/docker/image/build/
- docker container run. https://docs.docker.com/reference/cli/docker/container/run/
- Build cache. https://docs.docker.com/build/cache/
- Storage drivers y capas. https://docs.docker.com/engine/storage/drivers/
- Volumes. https://docs.docker.com/engine/storage/volumes/
- Bind mounts. https://docs.docker.com/engine/storage/bind-mounts/
- Networking overview. https://docs.docker.com/engine/network/
- Resource constraints. https://docs.docker.com/engine/containers/resource_constraints/
- Docker Engine security. https://docs.docker.com/engine/security/
- Docker Compose. https://docs.docker.com/compose/
- Control startup order (Compose). https://docs.docker.com/compose/how-tos/startup-order/
- Secrets in Compose. https://docs.docker.com/compose/how-tos/use-secrets/
- FastAPI in containers. https://fastapi.tiangolo.com/deployment/docker/

## Kubernetes, OCI y ecosistema

- *The History of Kubernetes & the Community Behind It* (2018): Kubernetes se publicó en junio de 2014.
  https://kubernetes.io/blog/2018/07/20/the-history-of-kubernetes-the-community-behind-it/
- Kubernetes components. https://kubernetes.io/docs/concepts/overview/components/
- Pods. https://kubernetes.io/docs/concepts/workloads/pods/
- Deployments. https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- Services. https://kubernetes.io/docs/concepts/services-networking/service/
- Container Runtime Interface (CRI). https://kubernetes.io/docs/concepts/architecture/cri/
- Dockershim removal FAQ (2022). https://kubernetes.io/blog/2022/02/17/dockershim-faq/
- Open Container Initiative, *About*: creada el 22 de junio de 2015. https://opencontainers.org/about/overview/
- OCI Image Spec. https://github.com/opencontainers/image-spec
- OCI Runtime Spec. https://github.com/opencontainers/runtime-spec
- OCI Distribution Spec. https://github.com/opencontainers/distribution-spec
- runc. https://github.com/opencontainers/runc
- containerd (CNCF). https://www.cncf.io/projects/containerd/
- CRI-O. https://cri-o.io/
- Podman. https://docs.podman.io/en/latest/

## Imágenes (Wikimedia Commons)

| Archivo | Autor / fuente | Licencia |
|---|---|---|
| `terminal-bremerhaven.jpg` | Carsten Steger. https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Bremerhaven_container_terminal_(view_from_the_southeast).jpg | CC BY-SA 4.0 |
| `terminal-bayport-houston.jpg` | formulanone. https://commons.wikimedia.org/wiki/File:Bayport_Container_Terminal_Aerial_-_Near_Houston_(43373625235).jpg | CC BY-SA 2.0 |
| `longshoremen-1906.jpg` | Asahel Curtis / MOHAI. https://commons.wikimedia.org/wiki/File:Longshoremen_unloading_cargo_from_a_freighter_by_handtruck,_1906_(MOHAI_7221).jpg | Dominio público |
| `longshoremen-1925.jpg` | Webster & Stevens / MOHAI. https://commons.wikimedia.org/wiki/File:Longshoremen_transferring_cargo_at_dockside,_ca_1925_(MOHAI_5529).jpg | Dominio público |
| `malcolm-mclean.jpg` | Maersk Line. https://commons.wikimedia.org/wiki/File:Malcolm_McLean_at_railing,_Port_Newark,_1957_(7312751706).jpg | CC BY-SA 2.0 |
| `ideal-x-drawing.jpg` | Karsten Kunibert (dibujo, no fotografía). https://commons.wikimedia.org/wiki/File:Ideal_X.jpg | Dominio público |

Modificaciones: la terminal de Bayport se redimensionó a 1920 px; al dibujo del *Ideal X* se le recortaron los márgenes. La foto de McLean tiene metadatos contradictorios en Commons (el título dice 1957, Port Newark; la descripción, Port Elizabeth, mediados de los 60), así que la diapositiva no indica fecha.

El logo `cncf.png` es de la comunidad Medellín Cloud Native Community Group y se usa con fines de identificación del evento.

Los iconos (`assets/icons/`), la ilustración de la grúa de la portada y todos los diagramas son originales de este proyecto.
