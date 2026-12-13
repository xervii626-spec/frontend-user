(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/store/features/auth/authSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearCredentials",
    ()=>clearCredentials,
    "default",
    ()=>__TURBOPACK__default__export__,
    "hydrateAuth",
    ()=>hydrateAuth,
    "setCredentials",
    ()=>setCredentials,
    "setTokens",
    ()=>setTokens
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    accessToken: null,
    refreshToken: null,
    player: null,
    remember: true,
    hydrated: false
};
const authSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "auth",
    initialState,
    reducers: {
        setCredentials (state, action) {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            state.player = action.payload.player;
            state.remember = action.payload.remember;
            state.hydrated = true;
        },
        setTokens (state, action) {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
        },
        hydrateAuth (state, action) {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            state.player = action.payload.player;
            state.remember = action.payload.remember;
            state.hydrated = true;
        },
        clearCredentials (state) {
            state.accessToken = null;
            state.refreshToken = null;
            state.player = null;
            state.hydrated = true;
        }
    }
});
const { setCredentials, setTokens, hydrateAuth, clearCredentials } = authSlice.actions;
const __TURBOPACK__default__export__ = authSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/locale.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_LOCALE",
    ()=>DEFAULT_LOCALE,
    "LOCALES",
    ()=>LOCALES,
    "LOCALE_STORAGE_KEY",
    ()=>LOCALE_STORAGE_KEY,
    "isLocale",
    ()=>isLocale,
    "loadStoredLocale",
    ()=>loadStoredLocale,
    "localeMeta",
    ()=>localeMeta,
    "saveStoredLocale",
    ()=>saveStoredLocale
]);
const LOCALE_STORAGE_KEY = "sd_locale";
const DEFAULT_LOCALE = "mm";
const LOCALES = [
    {
        id: "mm",
        label: "မြန်မာ",
        short: "MM",
        flagSrc: "/brand/flags/myanmar.png"
    },
    {
        id: "en",
        label: "English",
        short: "EN",
        flagSrc: "/brand/flags/usa.png"
    }
];
function isLocale(value) {
    return value === "mm" || value === "en";
}
function loadStoredLocale() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        return isLocale(raw) ? raw : DEFAULT_LOCALE;
    } catch (e) {
        return DEFAULT_LOCALE;
    }
}
function saveStoredLocale(locale) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch (e) {
    // ignore quota / private mode
    }
}
function localeMeta(locale) {
    var _LOCALES_find;
    return (_LOCALES_find = LOCALES.find((l)=>l.id === locale)) !== null && _LOCALES_find !== void 0 ? _LOCALES_find : LOCALES[0];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/features/locale/localeSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "hydrateLocale",
    ()=>hydrateLocale,
    "setLocale",
    ()=>setLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-client] (ecmascript)");
;
;
const initialState = {
    locale: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_LOCALE"],
    hydrated: false
};
const localeSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "locale",
    initialState,
    reducers: {
        hydrateLocale (state, action) {
            state.locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isLocale"])(action.payload) ? action.payload : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_LOCALE"];
            state.hydrated = true;
        },
        setLocale (state, action) {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isLocale"])(action.payload)) return;
            state.locale = action.payload;
            state.hydrated = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveStoredLocale"])(action.payload);
        }
    }
});
const { hydrateLocale, setLocale } = localeSlice.actions;
const __TURBOPACK__default__export__ = localeSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/auth-storage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearAuthSession",
    ()=>clearAuthSession,
    "loadAuthSession",
    ()=>loadAuthSession,
    "patchTokens",
    ()=>patchTokens,
    "saveAuthSession",
    ()=>saveAuthSession
]);
const TOKEN_KEY = "sd_player_token";
const REFRESH_KEY = "sd_player_refresh";
const PLAYER_KEY = "sd_player";
const REMEMBER_KEY = "sd_remember";
function store(remember) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return remember ? window.localStorage : window.sessionStorage;
}
function clearBoth() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    for (const s of [
        window.localStorage,
        window.sessionStorage
    ]){
        s.removeItem(TOKEN_KEY);
        s.removeItem(REFRESH_KEY);
        s.removeItem(PLAYER_KEY);
    }
    window.localStorage.removeItem(REMEMBER_KEY);
}
function saveAuthSession(params) {
    clearBoth();
    const s = store(params.remember);
    s.setItem(TOKEN_KEY, params.accessToken);
    s.setItem(REFRESH_KEY, params.refreshToken);
    s.setItem(PLAYER_KEY, JSON.stringify(params.player));
    window.localStorage.setItem(REMEMBER_KEY, params.remember ? "1" : "0");
}
function patchTokens(accessToken, refreshToken, remember) {
    const s = store(remember);
    s.setItem(TOKEN_KEY, accessToken);
    s.setItem(REFRESH_KEY, refreshToken);
}
function loadAuthSession() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const remember = window.localStorage.getItem(REMEMBER_KEY) === "1";
    const s = store(remember);
    const accessToken = s.getItem(TOKEN_KEY);
    const refreshToken = s.getItem(REFRESH_KEY);
    const raw = s.getItem(PLAYER_KEY);
    if (!accessToken || !raw) return null;
    try {
        const player = JSON.parse(raw);
        if (!(player === null || player === void 0 ? void 0 : player.id) || !(player === null || player === void 0 ? void 0 : player.username)) return null;
        return {
            accessToken,
            refreshToken,
            player,
            remember
        };
    } catch (e) {
        return null;
    }
}
function clearAuthSession() {
    clearBoth();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/baseApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "baseApi",
    ()=>baseApi,
    "resolveApiBase",
    ()=>resolveApiBase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$react$2f$rtk$2d$query$2d$react$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/query/react/rtk-query-react.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/query/rtk-query.modern.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/auth/authSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-storage.ts [app-client] (ecmascript)");
;
;
;
function resolveApiBase() {
    var _process_env_NEXT_PUBLIC_API_URL;
    const fromEnv = (_process_env_NEXT_PUBLIC_API_URL = ("TURBOPACK compile-time value", "http://localhost:5001")) === null || _process_env_NEXT_PUBLIC_API_URL === void 0 ? void 0 : _process_env_NEXT_PUBLIC_API_URL.replace(/\/$/, "");
    if (fromEnv) return fromEnv;
    if ("TURBOPACK compile-time truthy", 1) {
        return "http://localhost:5000";
    }
    //TURBOPACK unreachable
    ;
}
const rawBaseQuery = async (args, api, extra)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchBaseQuery"])({
        baseUrl: resolveApiBase(),
        prepareHeaders: (headers, param)=>{
            let { getState } = param;
            const token = getState().auth.accessToken;
            if (token) {
                headers.set("Authorization", "Bearer ".concat(token));
            }
            return headers;
        }
    })(args, api, extra);
};
let refreshPromise = null;
async function tryRefresh(api, extra) {
    const state = api.getState();
    const refreshToken = state.auth.refreshToken;
    if (!refreshToken) return false;
    const result = await rawBaseQuery({
        url: "/auth/refresh",
        method: "POST",
        body: {
            refreshToken
        }
    }, api, extra);
    if (result.error || !result.data) return false;
    const data = result.data;
    if (!data.accessToken || !data.refreshToken) return false;
    api.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTokens"])({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken
    }));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["patchTokens"])(data.accessToken, data.refreshToken, state.auth.remember);
    return true;
}
const baseQueryWithReauth = async (args, api, extra)=>{
    let result = await rawBaseQuery(args, api, extra);
    if (result.error && result.error.status === 401) {
        const url = typeof args === "string" ? args : typeof args.url === "string" ? args.url : "";
        if (url.includes("/auth/login") || url.includes("/auth/refresh") || url.includes("/auth/register")) {
            return result;
        }
        if (!refreshPromise) {
            refreshPromise = tryRefresh(api, extra).finally(()=>{
                refreshPromise = null;
            });
        }
        const ok = await refreshPromise;
        if (ok) {
            result = await rawBaseQuery(args, api, extra);
        } else {
            api.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearCredentials"])());
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuthSession"])();
            if ("object" !== "undefined" && !window.location.pathname.startsWith("/login")) {
                window.location.replace("/login");
            }
        }
    }
    return result;
};
const baseApi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$react$2f$rtk$2d$query$2d$react$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createApi"])({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    // Keep cached pages snappy; mutations still invalidate tags for freshness
    keepUnusedDataFor: 120,
    refetchOnFocus: false,
    refetchOnReconnect: true,
    refetchOnMountOrArgChange: 30,
    tagTypes: [
        "Me",
        "Games",
        "Wallet",
        "Bonus",
        "Quests",
        "BigWins",
        "MyBigWins",
        "Leaderboard",
        "Announcements",
        "Notifications",
        "Faqs",
        "Chat",
        "Ads"
    ],
    endpoints: ()=>({})
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/query/rtk-query.modern.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/auth/authSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/locale/localeSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
;
;
;
;
const makeStore = ()=>{
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            auth: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            locale: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            [__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].reducerPath]: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].reducer
        },
        middleware: (getDefaultMiddleware)=>getDefaultMiddleware().concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].middleware),
        devTools: ("TURBOPACK compile-time value", "development") !== "production"
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$query$2f$rtk$2d$query$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setupListeners"])(store.dispatch);
    return store;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/StoreProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/auth/authSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/locale/localeSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function createHydratedStore() {
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStore"])();
    if ("TURBOPACK compile-time truthy", 1) {
        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hydrateLocale"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadStoredLocale"])()));
        const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAuthSession"])();
        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hydrateAuth"])(saved ? {
            accessToken: saved.accessToken,
            refreshToken: saved.refreshToken,
            player: saved.player,
            remember: saved.remember
        } : {
            accessToken: null,
            refreshToken: null,
            player: null,
            remember: true
        }));
    }
    return store;
}
function StoreProvider(param) {
    let { children } = param;
    _s();
    const storeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    if (!storeRef.current) {
        storeRef.current = createHydratedStore();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: storeRef.current,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/store/StoreProvider.tsx",
        lineNumber: 43,
        columnNumber: 10
    }, this);
}
_s(StoreProvider, "EtiU7pDwGhTDZwMnrKEqZbxjqXE=");
_c = StoreProvider;
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_d12db3f7._.js.map