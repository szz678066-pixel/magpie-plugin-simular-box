import * as __orig from "./index.mjs";
import { wrapPluginModule } from "./wrap-chrome-oauth.mjs";
const __wrapped = wrapPluginModule(__orig, { namespace: "simular-box" });
export const BoxTools = __wrapped["BoxTools"];
export const _internal = __wrapped["_internal"];
