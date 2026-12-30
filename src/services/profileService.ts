import { createMockProfiles } from "@/mock/profiles";
import type { Profile } from "@/common/typeInterface";

// 目前回傳假資料。後端完成後只需改這裡：
// 改用 apiHelper 呼叫 API，並把回傳欄位轉成 Profile 型別，畫面不用動。
const getProfiles = async (lang: string): Promise<Profile[]> => {
  return createMockProfiles(lang);
};

const getProfileById = async (id: string, lang: string): Promise<Profile | null> => {
  return createMockProfiles(lang).find((e) => e.id === id) ?? null;
};

export default {
  getProfiles,
  getProfileById,
};
