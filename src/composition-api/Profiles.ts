import { ref, computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useStore } from "@/store";
import profileService from "@/services/profileService";
import type { Profile } from "@/common/typeInterface";

const perPage = 10;

//作品列表：篩選與分頁
export function Profiles() {
  const { t, locale } = useI18n();
  const store = useStore();

  const profiles = ref<Profile[]>([]);
  const filterValue = ref("all");
  const nowPage = ref(1);

  //+++++++++++++++++++++++++++++++++++++
  //computed
  //+++++++++++++++++++++++++++++++++++++
  const filterItems = computed(() => [
    { name: t("Profile.Catorge.All"), id: "all" },
    { name: t("Profile.Catorge.Web"), id: "web" },
    { name: t("Profile.Catorge.Imitate"), id: "cob" },
    { name: t("Profile.Catorge.Testing"), id: "test" },
    { name: t("Profile.Catorge.Design"), id: "ui" },
  ]);

  //符合篩選的全部作品(不分頁)
  const filteredProfiles = computed(() =>
    filterValue.value === "all"
      ? profiles.value
      : profiles.value.filter((e) => e.key === filterValue.value)
  );

  //目前頁面的作品
  const profilesData = computed(() => {
    const first = (nowPage.value - 1) * perPage;
    return filteredProfiles.value.slice(first, first + perPage);
  });

  //++++++++++++++++++++++++++++
  //         Function
  //++++++++++++++++++++++++++++
  const changeOption = (val: string) => {
    filterValue.value = val;
    nowPage.value = 1;
  };

  const changePage = (val: number) => {
    nowPage.value = val;
  };

  //切換語言時重新取得資料，cancelled 避免較慢的舊回應蓋掉新資料
  watch(
    locale,
    async (lang, _old, onCleanup) => {
      let cancelled = false;
      onCleanup(() => (cancelled = true));

      store.loading = true;
      try {
        const data = await profileService.getProfiles(lang);
        if (!cancelled) profiles.value = data;
      } finally {
        if (!cancelled) store.loading = false;
      }
    },
    { immediate: true }
  );

  return {
    filterItems,
    filteredProfiles,
    profilesData,
    filterValue,
    nowPage,
    perPage,
    changeOption,
    changePage,
  };
}

//單一作品
export function ProfileDetails(getId: () => string) {
  const { locale } = useI18n();
  const store = useStore();

  const profile = ref<Profile | null>(null);
  const notFound = ref(false);

  watch(
    [getId, locale],
    async ([id, lang], _old, onCleanup) => {
      let cancelled = false;
      onCleanup(() => (cancelled = true));

      store.loading = true;
      try {
        const data = await profileService.getProfileById(id, lang);
        if (cancelled) return;
        profile.value = data;
        notFound.value = !data;
      } finally {
        if (!cancelled) store.loading = false;
      }
    },
    { immediate: true }
  );

  return { profile, notFound };
}
