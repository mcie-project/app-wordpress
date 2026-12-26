<p align="center"><img src="logo.svg" alt="App-WordPress" width="220"></p>

# App-WordPress

Les projets WordPress de l'intranet de formation [inframcie.fr](https://inframcie.fr), par Serge Martins.

Les projets sont regroupés dans l'organisation [github.com/app-wordpress](https://github.com/app-wordpress).

| Projet | Description | Téléchargements |
|---|---|---|
| [MCIE WP Plugin](https://github.com/app-wordpress/mcie-wp-plugin) | 22 extensions : annuaire LDAP et Active Directory, assistance, Kanban, visioconférence, webmail, newsletter, statistiques… | [Les ZIP](https://github.com/app-wordpress/mcie-wp-plugin/tree/main/zip) |

Le dossier `mcie-wp-plugin` est un sous-dépôt (« submodule ») : il pointe vers le dépôt de l'extension, à une version précise.

## Installation

```bash
git clone --recurse-submodules https://github.com/mcie-project/app-wordpress
cd app-wordpress
./installer.sh --liste
./installer.sh --wp /var/www/html mcie-kanban mcie-stats
```

Sans ligne de commande : téléchargez un [ZIP](https://github.com/app-wordpress/mcie-wp-plugin/tree/main/zip), puis dans WordPress ouvrez **Extensions › Ajouter › Téléverser une extension**.

Le bouton « Download ZIP » de GitHub ne contient pas les sous-dépôts : utilisez la commande ci-dessus ou les ZIP des extensions.

## Mettre à jour

```bash
git pull
git submodule update --init --remote
```

## Documentation

- [Guide illustré (PDF)](https://github.com/app-wordpress/mcie-wp-plugin/blob/main/docs/guide-app-wordpress.pdf)
- [Prérequis et limites à connaître](https://github.com/app-wordpress/mcie-wp-plugin#à-savoir)

## Les autres projets

Serveurs, messagerie, applications et jeux pour Debian 13 : [App-Debian](https://github.com/app-debian).

## Licence

[GPL version 2](LICENSE) ou ultérieure.
