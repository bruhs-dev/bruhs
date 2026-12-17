//! Exact storage locations, including managed data that must never be offered as a direct Trash action.

use std::path::Path;

use super::{rebuildable, Risk, Rule};

const DOWNLOAD_CACHE: Rule = rebuildable(
    "cache", "Downloaded packages or generated package caches.",
    "Stop the package manager and builds first. Packages will need downloading again; keep anything required offline or edited locally.",
);

const PNPM_STORE: Rule = managed(
    "package_store", "pnpm's shared package store.",
    "Packages can share blocks with installed projects. The store's measured size is not a promise of freed space. Keep global tools and package manager installations.",
    "Use pnpm store prune to remove unreferenced packages, then measure free space again.",
);

const TOOLCHAINS: Rule = managed(
    "toolchains", "Installed language runtimes or development tools.",
    "These are installations, not disposable build caches. Projects and running tools may still require specific versions.",
    "Review installed versions with the owning version manager and uninstall only versions no project needs.",
);

const MODEL_CACHE: Rule = managed(
    "model_cache", "Downloaded Hugging Face models, datasets or shared download chunks.",
    "Downloads can be large or unavailable later, require authentication, or be needed offline. Keep locally edited models and datasets. Authentication files outside these download folders are excluded.",
    "Review downloads with Hugging Face's cache tools and remove only unused revisions or chunks; let the tool account for shared blobs.",
);

const LOCATIONS: &[(&str, Rule)] = &[
    (".npm/_cacache", DOWNLOAD_CACHE),
    (".cache/pip", DOWNLOAD_CACHE),
    (".cache/go-build", DOWNLOAD_CACHE),
    (".bun/install/cache", DOWNLOAD_CACHE),
    (".cargo/registry/cache", DOWNLOAD_CACHE),
    (".cargo/registry/src", DOWNLOAD_CACHE),
    (".gradle/caches", DOWNLOAD_CACHE),
    ("Library/pnpm/store", PNPM_STORE),
    (".local/share/pnpm/store", PNPM_STORE),
    (".pnpm-store", PNPM_STORE),
    (".cache/uv", managed(
        "package_store", "uv's shared Python package and build cache.",
        "Running Python tools and environments may share cached files. Recreating removed downloads requires access to their package indexes.",
        "Use uv cache prune for unused entries or uv cache clean for the full cache while no uv operations are running.",
    )),
    (".npm/_npx", managed(
        "package_store", "Cached installations used by npm exec and npx.",
        "Running command-line tools and MCP servers can be executing from these folders. Removing them can interrupt the tools.",
        "Stop tools launched by npm exec or npx, then review and remove unused installations with npm's cache commands.",
    )),
    (".cache/huggingface/hub", MODEL_CACHE),
    (".cache/huggingface/xet", MODEL_CACHE),
    (".rustup/toolchains", TOOLCHAINS),
    (".nvm/versions", TOOLCHAINS),
    (".pyenv/versions", TOOLCHAINS),
    ("Library/pnpm/.tools", TOOLCHAINS),
    ("Library/pnpm/global", TOOLCHAINS),
    (".gradle/jdks", TOOLCHAINS),
    ("Library/Containers/com.docker.docker/Data/vms", managed(
        "docker", "Docker Desktop's virtual disks containing images, build cache, containers and volumes.",
        "Virtual disks can contain databases and unique container data. Their logical size can greatly exceed allocated space. Never delete the disk image to clear a cache.",
        "Inspect Docker Desktop's disk usage or docker system df. Prune reviewed build cache or unused images through Docker, preserving containers and volumes you need.",
    )),
    ("Library/Application Support/Claude/vm_bundles", managed(
        "virtual_machine", "Claude's local virtual-machine bundles.",
        "A virtual machine may contain active sessions or unique working files. Its entire size is not disposable cache.",
        "Review local environment storage in Claude and use its own controls to remove environments you no longer need.",
    )),
    ("Library/Application Support/MobileSync/Backup", managed(
        "device_backups", "Local iPhone and iPad backups.",
        "These may be the only backups of a device. Deleting them is permanent and may remove your restore point.",
        "Connect the device in Finder and review Manage Backups before deleting an unneeded backup.",
    )),
    ("Library/Application Support/Steam/steamapps", managed(
        "games", "Steam's installed games and workshop content.",
        "Games may include local saves, mods or workshop content that cannot be restored by downloading the game alone.",
        "Use Steam's storage manager to uninstall games after preserving saves and local mods.",
    )),
    ("Library/Android/sdk", managed(
        "android_sdk", "Installed Android SDKs, emulators, system images and toolchains.",
        "Projects and emulator devices may require installed SDK versions. Keep the command-line tools and platforms you use.",
        "Review unused system images, platforms and NDK versions in Android Studio's SDK Manager.",
    )),
    (".android/avd", managed(
        "android_devices", "Android emulator devices, snapshots and application data.",
        "Deleting a virtual device loses its installed apps and test data. Do not remove individual virtual-disk files manually.",
        "Remove only unneeded virtual devices through Android Studio's Device Manager.",
    )),
    ("/Library/Developer/CoreSimulator", managed(
        "simulator_runtimes", "System-wide Apple simulator runtimes and caches.",
        "Mounted runtimes and shared caches are managed by Xcode. Do not delete their disk images or runtime directories manually.",
        "Review unused simulator runtimes in Xcode Settings and remove them with Xcode's component management tools.",
    )),
];

const fn managed(
    category: &'static str,
    reason: &'static str,
    caution: &'static str,
    next_step: &'static str,
) -> Rule {
    Rule {
        category,
        reason,
        caution,
        next_step,
        risk: Risk::Managed,
    }
}

pub(super) fn rule(path: &Path, home: &Path) -> Option<Rule> {
    let relative = path.strip_prefix(home).ok();
    LOCATIONS.iter().find_map(|(location, rule)| {
        let location = Path::new(location);
        let target = if location.is_absolute() {
            path
        } else {
            relative?
        };
        (target == location || (rule.risk == Risk::Managed && target.starts_with(location)))
            .then_some(*rule)
    })
}

pub(super) fn contains_location(path: &Path, home: &Path) -> bool {
    let relative = path.strip_prefix(home).ok();
    LOCATIONS.iter().any(|(location, _)| {
        let location = Path::new(location);
        if location.is_absolute() {
            location.starts_with(path)
        } else {
            relative.map_or_else(
                || home.starts_with(path),
                |relative| location.starts_with(relative),
            )
        }
    })
}
