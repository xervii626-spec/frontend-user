(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/store/hooks.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector,
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
;
const useAppDispatch = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"].withTypes();
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"].withTypes();
const useAppStore = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"].withTypes();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/authApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authApi",
    ()=>authApi,
    "useChangePasswordMutation",
    ()=>useChangePasswordMutation,
    "useLazyMeQuery",
    ()=>useLazyMeQuery,
    "useLoginMutation",
    ()=>useLoginMutation,
    "useLogoutMutation",
    ()=>useLogoutMutation,
    "useMeQuery",
    ()=>useMeQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const authApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    overrideExisting: true,
    endpoints: (build)=>({
            login: build.mutation({
                query: (body)=>({
                        url: "/auth/login",
                        method: "POST",
                        body
                    })
            }),
            me: build.query({
                query: ()=>"/auth/me",
                providesTags: [
                    "Me"
                ]
            }),
            changePassword: build.mutation({
                query: (body)=>({
                        url: "/auth/change-password",
                        method: "POST",
                        body
                    })
            }),
            logout: build.mutation({
                query: ()=>({
                        url: "/auth/logout",
                        method: "POST"
                    }),
                invalidatesTags: [
                    "Me",
                    "Wallet"
                ]
            })
        })
});
const { useLoginMutation, useMeQuery, useLazyMeQuery, useChangePasswordMutation, useLogoutMutation } = authApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/usePlayerRealtime.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePlayerRealtime",
    ()=>usePlayerRealtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function usePlayerRealtime() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "usePlayerRealtime.useAppSelector[token]": (s)=>s.auth.accessToken
    }["usePlayerRealtime.useAppSelector[token]"]);
    const hydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "usePlayerRealtime.useAppSelector[hydrated]": (s)=>s.auth.hydrated
    }["usePlayerRealtime.useAppSelector[hydrated]"]);
    const esRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [bigWinToast, setBigWinToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const dismissBigWin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePlayerRealtime.useCallback[dismissBigWin]": ()=>setBigWinToast(null)
    }["usePlayerRealtime.useCallback[dismissBigWin]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePlayerRealtime.useEffect": ()=>{
            if (!hydrated || !token) {
                var _esRef_current;
                (_esRef_current = esRef.current) === null || _esRef_current === void 0 ? void 0 : _esRef_current.close();
                esRef.current = null;
                return;
            }
            let cancelled = false;
            let es = null;
            let renewTimer = null;
            async function connect() {
                try {
                    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveApiBase"])();
                    const res = await fetch("".concat(base, "/payments/events/ticket"), {
                        method: "POST",
                        headers: {
                            Authorization: "Bearer ".concat(token),
                            "Content-Type": "application/json"
                        }
                    });
                    if (!res.ok) return;
                    const body = await res.json();
                    if (!body.ticket || cancelled) return;
                    es = new EventSource("".concat(base, "/payments/events?ticket=").concat(encodeURIComponent(body.ticket)));
                    esRef.current = es;
                    es.onmessage = ({
                        "usePlayerRealtime.useEffect.connect": (msg)=>{
                            var _payload_payload;
                            let payload = {};
                            try {
                                payload = JSON.parse(msg.data);
                            } catch (e) {
                                return;
                            }
                            if (payload.type === "payment_status") {
                                dispatch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].util.invalidateTags([
                                    "Wallet",
                                    "Me"
                                ]));
                                return;
                            }
                            if (payload.type === "big_win" && ((_payload_payload = payload.payload) === null || _payload_payload === void 0 ? void 0 : _payload_payload.id) != null) {
                                const p = payload.payload;
                                dispatch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].util.invalidateTags([
                                    "MyBigWins",
                                    "BigWins"
                                ]));
                                var _p_amountMmk, _p_thresholdMmk, _p_gameId, _p_gameName;
                                setBigWinToast({
                                    id: p.id,
                                    amountMmk: (_p_amountMmk = p.amountMmk) !== null && _p_amountMmk !== void 0 ? _p_amountMmk : "0",
                                    thresholdMmk: (_p_thresholdMmk = p.thresholdMmk) !== null && _p_thresholdMmk !== void 0 ? _p_thresholdMmk : "0",
                                    gameId: (_p_gameId = p.gameId) !== null && _p_gameId !== void 0 ? _p_gameId : null,
                                    gameName: (_p_gameName = p.gameName) !== null && _p_gameName !== void 0 ? _p_gameName : null
                                });
                            }
                        }
                    })["usePlayerRealtime.useEffect.connect"];
                    renewTimer = setTimeout({
                        "usePlayerRealtime.useEffect.connect": ()=>{
                            es === null || es === void 0 ? void 0 : es.close();
                            if (!cancelled) void connect();
                        }
                    }["usePlayerRealtime.useEffect.connect"], 50_000);
                } catch (e) {
                // ignore; reconnect on next effect/token change
                }
            }
            void connect();
            return ({
                "usePlayerRealtime.useEffect": ()=>{
                    cancelled = true;
                    if (renewTimer) clearTimeout(renewTimer);
                    es === null || es === void 0 ? void 0 : es.close();
                    if (esRef.current === es) esRef.current = null;
                }
            })["usePlayerRealtime.useEffect"];
        }
    }["usePlayerRealtime.useEffect"], [
        hydrated,
        token,
        dispatch
    ]);
    return {
        bigWinToast,
        dismissBigWin
    };
}
_s(usePlayerRealtime, "/CyTe1HdsB+YqwjPHZZTEL5d26g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Skeleton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrandedChecking",
    ()=>BrandedChecking,
    "QuestCardSkeleton",
    ()=>QuestCardSkeleton,
    "RowsSkeleton",
    ()=>RowsSkeleton,
    "SkeletonBar",
    ()=>SkeletonBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
;
;
function SkeletonBar(param) {
    let { className = "" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": true,
        className: "animate-pulse rounded-md bg-[#2a2418] ".concat(className)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = SkeletonBar;
function BrandedChecking(param) {
    let { message } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/brand/login-bg-white-gold.jpg",
                alt: "",
                "aria-hidden": true,
                className: "absolute inset-0 h-full w-full object-cover opacity-[0.14] brightness-[0.55] contrast-125 saturate-75"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.90)_100%)]"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex flex-col items-center px-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/brand/sd-logo-gold.png",
                        alt: "Shwe Dunn",
                        width: 92,
                        height: 92,
                        className: "h-[92px] w-[92px] animate-pulse object-contain drop-shadow-[0_6px_18px_rgba(196,154,42,0.40)]",
                        priority: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.22em] text-[#e8c547]",
                        children: "SHWE DUNN"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 h-8 w-8 animate-spin rounded-full border-[3px] border-[#d4af37]/35 border-t-[#e8c547]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-[0.85rem] font-medium tracking-wide text-[#9a8a68]",
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 w-52 space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3 w-full"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mx-auto h-3 w-3/4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mx-auto h-3 w-1/2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c1 = BrandedChecking;
function QuestCardSkeleton() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)] sm:px-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "h-5 w-2/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "mt-2 h-3.5 w-3/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 flex flex-wrap items-end gap-x-8 gap-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-2.5 w-12"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mt-1.5 h-4 w-20"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-2.5 w-12"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mt-1.5 h-4 w-20"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-[160px] flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                            className: "h-2.5 w-full rounded-full"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Skeleton.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-10 w-28 rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c2 = QuestCardSkeleton;
function RowsSkeleton(param) {
    let { rows = 3 } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-2.5",
        "aria-hidden": true,
        children: Array.from({
            length: rows
        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3 px-1 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3.5 w-2/5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3 w-3/5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-4 w-24 shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-6 w-16 shrink-0 rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this)
                ]
            }, i, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_c3 = RowsSkeleton;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "SkeletonBar");
__turbopack_context__.k.register(_c1, "BrandedChecking");
__turbopack_context__.k.register(_c2, "QuestCardSkeleton");
__turbopack_context__.k.register(_c3, "RowsSkeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/announcementsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "announcementsApi",
    ()=>announcementsApi,
    "useGetAnnouncementInboxQuery",
    ()=>useGetAnnouncementInboxQuery,
    "useMarkAllAnnouncementsReadMutation",
    ()=>useMarkAllAnnouncementsReadMutation,
    "useMarkAnnouncementReadMutation",
    ()=>useMarkAnnouncementReadMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const announcementsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getAnnouncementInbox: build.query({
                query: (params)=>{
                    var _params_limit;
                    return {
                        url: "/announcements/inbox",
                        params: {
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 10
                        }
                    };
                },
                providesTags: [
                    "Announcements"
                ]
            }),
            markAnnouncementRead: build.mutation({
                query: (announcementId)=>({
                        url: "/announcements/".concat(announcementId, "/read"),
                        method: "POST"
                    }),
                invalidatesTags: [
                    "Announcements"
                ]
            }),
            markAllAnnouncementsRead: build.mutation({
                query: ()=>({
                        url: "/announcements/read-all",
                        method: "POST"
                    }),
                invalidatesTags: [
                    "Announcements"
                ]
            })
        })
});
const { useGetAnnouncementInboxQuery, useMarkAnnouncementReadMutation, useMarkAllAnnouncementsReadMutation } = announcementsApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/AnnouncementToast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnnouncementToast",
    ()=>AnnouncementToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$announcementsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/announcementsApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function AnnouncementToast() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "AnnouncementToast.useAppSelector[accessToken]": (s)=>s.auth.accessToken
    }["AnnouncementToast.useAppSelector[accessToken]"]);
    const playerId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "AnnouncementToast.useAppSelector[playerId]": (s)=>{
            var _s_auth_player;
            var _s_auth_player_id;
            return (_s_auth_player_id = (_s_auth_player = s.auth.player) === null || _s_auth_player === void 0 ? void 0 : _s_auth_player.id) !== null && _s_auth_player_id !== void 0 ? _s_auth_player_id : null;
        }
    }["AnnouncementToast.useAppSelector[playerId]"]);
    const { data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$announcementsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAnnouncementInboxQuery"])({
        limit: 10
    }, {
        skip: !accessToken
    });
    const [markRead] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$announcementsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMarkAnnouncementReadMutation"])();
    const seenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const baselinePlayerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [show, setShow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // In-app refetch trigger: returning to the tab/window refreshes inbox
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementToast.useEffect": ()=>{
            if (!accessToken) return;
            const refresh = {
                "AnnouncementToast.useEffect.refresh": ()=>{
                    if (document.visibilityState === "visible") {
                        dispatch(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].util.invalidateTags([
                            "Announcements"
                        ]));
                    }
                }
            }["AnnouncementToast.useEffect.refresh"];
            window.addEventListener("focus", refresh);
            document.addEventListener("visibilitychange", refresh);
            return ({
                "AnnouncementToast.useEffect": ()=>{
                    window.removeEventListener("focus", refresh);
                    document.removeEventListener("visibilitychange", refresh);
                }
            })["AnnouncementToast.useEffect"];
        }
    }["AnnouncementToast.useEffect"], [
        accessToken,
        dispatch
    ]);
    // Detect announcements that arrive after the baseline
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementToast.useEffect": ()=>{
            if (!data || !playerId) return;
            if (baselinePlayerRef.current !== playerId) {
                // First load for this player — baseline only, never toast old items
                baselinePlayerRef.current = playerId;
                seenRef.current = new Set(data.items.map({
                    "AnnouncementToast.useEffect": (i)=>i.id
                }["AnnouncementToast.useEffect"]));
                return;
            }
            const fresh = data.items.filter({
                "AnnouncementToast.useEffect.fresh": (i)=>!seenRef.current.has(i.id)
            }["AnnouncementToast.useEffect.fresh"]);
            if (fresh.length === 0) return;
            fresh.forEach({
                "AnnouncementToast.useEffect": (i)=>seenRef.current.add(i.id)
            }["AnnouncementToast.useEffect"]);
            // Already reading announcements — no toast needed
            if (pathname === "/announcements") return;
            setToast(fresh[0]);
        }
    }["AnnouncementToast.useEffect"], [
        data,
        playerId,
        pathname
    ]);
    // Drop in slowly, hold 3s, rise out slowly
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnouncementToast.useEffect": ()=>{
            if (!toast) return;
            timersRef.current.forEach({
                "AnnouncementToast.useEffect": (t)=>window.clearTimeout(t)
            }["AnnouncementToast.useEffect"]);
            timersRef.current = [];
            const raf = window.requestAnimationFrame({
                "AnnouncementToast.useEffect.raf": ()=>setShow(true)
            }["AnnouncementToast.useEffect.raf"]);
            timersRef.current.push(window.setTimeout({
                "AnnouncementToast.useEffect": ()=>setShow(false)
            }["AnnouncementToast.useEffect"], 700 + 3000), window.setTimeout({
                "AnnouncementToast.useEffect": ()=>setToast(null)
            }["AnnouncementToast.useEffect"], 700 + 3000 + 700));
            return ({
                "AnnouncementToast.useEffect": ()=>{
                    window.cancelAnimationFrame(raf);
                    timersRef.current.forEach({
                        "AnnouncementToast.useEffect": (t)=>window.clearTimeout(t)
                    }["AnnouncementToast.useEffect"]);
                    timersRef.current = [];
                }
            })["AnnouncementToast.useEffect"];
        }
    }["AnnouncementToast.useEffect"], [
        toast
    ]);
    function dismiss() {
        timersRef.current.forEach((t)=>window.clearTimeout(t));
        timersRef.current = [];
        setShow(false);
        window.setTimeout(()=>setToast(null), 700);
    }
    function onOpen() {
        if (toast) void markRead(toast.announcementId);
        dismiss();
        router.push("/announcements");
    }
    if (!toast) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed inset-x-0 top-3 z-[90] flex justify-center px-3 sm:top-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "button",
            tabIndex: 0,
            onClick: onOpen,
            onKeyDown: (e)=>{
                if (e.key === "Enter") onOpen();
            },
            className: "pointer-events-auto w-full max-w-[430px] cursor-pointer overflow-hidden rounded-2xl border border-[#d9b64f] bg-white text-left shadow-[0_20px_50px_rgba(43,29,8,0.35)] transition-all duration-700 ease-out ".concat(show ? "translate-y-0 opacity-100" : "-translate-y-[130%] opacity-0"),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-1 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]",
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 px-4 py-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/brand/sd-logo-gold.png",
                            alt: "",
                            width: 40,
                            height: 40,
                            className: "mt-0.5 h-10 w-10 shrink-0 object-contain"
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[0.62rem] font-extrabold tracking-[0.2em] text-[#a67c1a]",
                                    children: "NEW ANNOUNCEMENT"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 truncate text-[0.92rem] font-extrabold text-[#2b1d08]",
                                    children: toast.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                toast.description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 line-clamp-2 text-[0.8rem] leading-snug text-[#6f6046]",
                                    children: toast.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Dismiss announcement",
                            onClick: (e)=>{
                                e.stopPropagation();
                                dismiss();
                            },
                            className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e7cf8f] bg-white text-[0.8rem] font-bold text-[#8a6410] transition hover:bg-[#fdf3d7]",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
                    lineNumber: 130,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
            lineNumber: 113,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/lobby/AnnouncementToast.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, this);
}
_s(AnnouncementToast, "oEpXDCdoVW+vIIGy0/yAyIOfpn0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$announcementsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAnnouncementInboxQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$announcementsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMarkAnnouncementReadMutation"]
    ];
});
_c = AnnouncementToast;
var _c;
__turbopack_context__.k.register(_c, "AnnouncementToast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/BigWinToast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BigWinToast",
    ()=>BigWinToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function BigWinToast(param) {
    let { toast, onDismiss } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [show, setShow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BigWinToast.useEffect": ()=>{
            if (!toast) {
                setShow(false);
                return;
            }
            const raf = requestAnimationFrame({
                "BigWinToast.useEffect.raf": ()=>setShow(true)
            }["BigWinToast.useEffect.raf"]);
            const hide = window.setTimeout({
                "BigWinToast.useEffect.hide": ()=>{
                    setShow(false);
                    window.setTimeout(onDismiss, 400);
                }
            }["BigWinToast.useEffect.hide"], 5500);
            return ({
                "BigWinToast.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.clearTimeout(hide);
                }
            })["BigWinToast.useEffect"];
        }
    }["BigWinToast.useEffect"], [
        toast,
        onDismiss
    ]);
    if (!toast) return null;
    const gameLabel = toast.gameName || (toast.gameId != null ? "Game #".concat(toast.gameId) : null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed inset-x-0 top-3 z-[100] flex justify-center px-3 sm:top-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "status",
            className: "pointer-events-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-[#d9b64f] bg-[#0f120c] text-left shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out ".concat(show ? "translate-y-0 opacity-100" : "-translate-y-[120%] opacity-0"),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-1 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]",
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 px-4 py-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[0.62rem] font-extrabold tracking-[0.2em] text-[#d4af37]",
                                    children: "BIG WIN"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xl font-extrabold tabular-nums text-[#f5efe0]",
                                    children: [
                                        fmt(toast.amountMmk),
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-bold text-[#d4af37]",
                                            children: "MMK"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this),
                                gameLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 truncate text-[0.8rem] text-[#9a9280]",
                                    children: gameLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>{
                                        onDismiss();
                                        router.push("/big-wins");
                                    },
                                    className: "mt-2 text-[0.72rem] font-bold tracking-wide text-[#d4af37] underline-offset-2 hover:underline",
                                    children: "View my big wins"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Dismiss",
                            onClick: onDismiss,
                            className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#3a3428] text-[0.8rem] font-bold text-[#9a9280] transition hover:border-[#d4af37] hover:text-[#d4af37]",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/lobby/BigWinToast.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/lobby/BigWinToast.tsx",
            lineNumber: 51,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/lobby/BigWinToast.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
_s(BigWinToast, "hN7Z8hGdPezTS4iOyb0uwQIadQc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = BigWinToast;
function fmt(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return n;
    return v.toLocaleString("en-US", {
        maximumFractionDigits: 0
    });
}
var _c;
__turbopack_context__.k.register(_c, "BigWinToast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/auth/AuthGuard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthGuard",
    ()=>AuthGuard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/auth/authSlice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-storage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/authApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePlayerRealtime$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/usePlayerRealtime.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$AnnouncementToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/AnnouncementToast.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$BigWinToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/BigWinToast.tsx [app-client] (ecmascript)");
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
;
;
;
function AuthGuard(param) {
    let { children } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const { accessToken, hydrated, player } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "AuthGuard.useAppSelector": (s)=>s.auth
    }["AuthGuard.useAppSelector"]);
    const { bigWinToast, dismissBigWin } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePlayerRealtime$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePlayerRealtime"])();
    const { isError, isLoading, data, isUninitialized } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"])(undefined, {
        skip: !hydrated || !accessToken,
        // Revalidate at most once per minute on remount — don't block UI
        refetchOnMountOrArgChange: 60
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthGuard.useEffect": ()=>{
            if (!hydrated) return;
            if (!accessToken) {
                router.replace("/login");
            }
        }
    }["AuthGuard.useEffect"], [
        hydrated,
        accessToken,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthGuard.useEffect": ()=>{
            var _data_player;
            if (!hydrated || !accessToken) return;
            // Only decide after the first /me attempt finishes
            if (isUninitialized || isLoading) return;
            if (data === null || data === void 0 ? void 0 : (_data_player = data.player) === null || _data_player === void 0 ? void 0 : _data_player.isBlocked) {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearCredentials"])());
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuthSession"])();
                router.replace("/login");
                return;
            }
            // Don't kick on transient refetch errors if we still have cached /me
            if (isError && !data) {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearCredentials"])());
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuthSession"])();
                router.replace("/login");
            }
        }
    }["AuthGuard.useEffect"], [
        hydrated,
        accessToken,
        isUninitialized,
        isLoading,
        isError,
        data,
        dispatch,
        router
    ]);
    if (!hydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandedChecking"], {
            message: "Loading…"
        }, void 0, false, {
            fileName: "[project]/src/components/auth/AuthGuard.tsx",
            lineNumber: 62,
            columnNumber: 12
        }, this);
    }
    if (!accessToken) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandedChecking"], {
            message: "Redirecting to login…"
        }, void 0, false, {
            fileName: "[project]/src/components/auth/AuthGuard.tsx",
            lineNumber: 66,
            columnNumber: 12
        }, this);
    }
    // Only block cold start when we have no session hint yet
    if (!player && !data && (isLoading || isUninitialized)) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandedChecking"], {
            message: "Checking session…"
        }, void 0, false, {
            fileName: "[project]/src/components/auth/AuthGuard.tsx",
            lineNumber: 71,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$AnnouncementToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnnouncementToast"], {}, void 0, false, {
                fileName: "[project]/src/components/auth/AuthGuard.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$BigWinToast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BigWinToast"], {
                toast: bigWinToast,
                onDismiss: dismissBigWin
            }, void 0, false, {
                fileName: "[project]/src/components/auth/AuthGuard.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(AuthGuard, "zYPS9yJGxehczn0OZ9Nhzk6qR+g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$usePlayerRealtime$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePlayerRealtime"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"]
    ];
});
_c = AuthGuard;
var _c;
__turbopack_context__.k.register(_c, "AuthGuard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/money-format.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatMmk",
    ()=>formatMmk,
    "formatUsd",
    ()=>formatUsd
]);
function formatUsd(value) {
    const n = Number(value !== null && value !== void 0 ? value : 0);
    if (Number.isNaN(n)) return "0.00";
    return n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function formatMmk(usd, rate) {
    const u = Number(usd !== null && usd !== void 0 ? usd : 0);
    const r = Number(rate !== null && rate !== void 0 ? rate : 0);
    if (Number.isNaN(u) || Number.isNaN(r)) return "0";
    return (u * r).toLocaleString("en-US", {
        maximumFractionDigits: 0
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/i18n/messages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "translate",
    ()=>translate,
    "translateVars",
    ()=>translateVars
]);
const en = {
    "nav.home": "HOME",
    "nav.casino": "CASINO",
    "nav.liveCasino": "LIVE CASINO",
    "nav.slots": "SLOTS",
    "nav.promotions": "PROMOTIONS",
    "nav.vip": "VIP",
    "nav.about": "ABOUT US",
    "lobby.nav.games": "GAMES",
    "lobby.nav.quests": "QUESTS",
    "lobby.nav.bigWins": "BIG WINS",
    "lobby.nav.announce": "ANNOUNCE",
    "lobby.nav.wallet": "WALLET",
    "lobby.nav.deposit": "DEPOSIT",
    "lobby.nav.profile": "Profile",
    "lobby.nav.gamesShort": "Games",
    "lobby.nav.questsShort": "Quests",
    "lobby.nav.bigWinsShort": "Wins",
    "lobby.nav.announceShort": "News",
    "lobby.nav.walletShort": "Wallet",
    "lobby.nav.depositShort": "Deposit",
    "lobby.showBalance": "Show balance",
    "lobby.hideBalance": "Hide balance",
    "cat.slots": "Slots",
    "cat.live": "Live Casino",
    "cat.jackpot": "Jackpot",
    "cat.popular": "Popular",
    "cat.search": "Search games...",
    "login.brandSub": "ONLINE CASINO",
    "login.playAt": "Play at",
    "login.tagline": "Trusted casino experience. Big wins.",
    "login.tagline2": "Real rewards.",
    "login.trust.secure": "100% SECURE",
    "login.trust.secureDesc": "Your security is our priority",
    "login.trust.payouts": "FAST PAYOUTS",
    "login.trust.payoutsDesc": "Quick & reliable withdrawals",
    "login.trust.licensed": "TRUSTED & LICENSED",
    "login.trust.licensedDesc": "Fair play, every time",
    "login.trust.support": "24/7 SUPPORT",
    "login.trust.supportDesc": "We're here to help",
    "login.welcome": "WELCOME BACK",
    "login.welcomeSub": "Sign in to continue your winning journey.",
    "login.username": "USERNAME",
    "login.usernamePh": "Enter your username",
    "login.password": "PASSWORD",
    "login.passwordPh": "Enter your password",
    "login.showPassword": "Show password",
    "login.hidePassword": "Hide password",
    "login.remember": "Remember me",
    "login.resetHint": "Contact support to reset password",
    "login.signIn": "SIGN IN",
    "login.signingIn": "SIGNING IN…",
    "login.newUser": "New to Shwe Dunn?",
    "login.registerTg": "Register via Telegram →",
    "login.askAgent": "Ask your agent for a register link.",
    "login.footer": "Play Responsibly. 18+ Only. | Shwe Dunn Online Casino is for entertainment purposes only.",
    "login.err.generic": "Login failed. Please try again.",
    "login.err.unreachable": "Cannot reach API. Is the backend running?",
    "login.err.invalid": "Invalid username or password",
    "login.err.noRefresh": "Login response missing refresh token. Update the API.",
    "profile.account": "Account",
    "profile.edit": "Edit",
    "profile.username": "Username",
    "profile.balance": "Balance",
    "profile.bonus": "Bonus",
    "profile.total": "Total",
    "profile.password": "Password",
    "profile.newPasswordPh": "New password",
    "profile.cancel": "Cancel",
    "profile.save": "Save",
    "profile.saving": "Saving…",
    "profile.openWallet": "Open Wallet",
    "profile.signOut": "Sign out",
    "profile.pwMin": "Password must be at least 6 characters.",
    "profile.pwOk": "Password changed successfully.",
    "profile.pwFail": "Could not update password.",
    "bigWins.title": "MY BIG WINS",
    "bigWins.sub": "Your big-win history · date, game, amount",
    "bigWins.total": "· {total} total",
    "bigWins.refreshing": "· refreshing…",
    "bigWins.refresh": "REFRESH",
    "bigWins.empty": "No big wins yet. Keep playing!",
    "bigWins.retry": "Retry",
    "bigWins.loadFail": "Could not load your big wins.",
    "bigWins.col.date": "DATE / TIME",
    "bigWins.col.game": "GAME",
    "bigWins.col.winMmk": "WIN MMK",
    "bigWins.col.winUsd": "WIN USD",
    "bigWins.col.detail": "DETAIL",
    "quests.title": "QUESTS",
    "quests.empty": "No quests available right now.",
    "quests.claimFail": "Could not claim",
    "quests.claimed": "Claimed {amount} MMK play bonus (bet only)",
    "announce.title": "ANNOUNCEMENTS",
    "announce.notifsTitle": "NOTIFICATIONS",
    "announce.listTitle": "ANNOUNCEMENTS",
    "announce.loading": "Loading announcements…",
    "announce.caughtUp": "You are all caught up",
    "announce.new": "{count} new",
    "announce.andNotifs": "· announcements & notifications",
    "announce.empty": "NO ANNOUNCEMENTS YET",
    "announce.emptyNotifs": "NO NOTIFICATIONS YET",
    "announce.loadFail": "COULDN'T LOAD",
    "announce.readAll": "Mark all read",
    "wallet.title": "WALLET",
    "wallet.available": "Available Balance",
    "wallet.pendingDep": "Pending Deposits",
    "wallet.pendingWd": "Pending Withdrawals",
    "wallet.history": "History",
    "wallet.deposit": "Deposit",
    "wallet.withdraw": "Withdraw",
    "wallet.empty": "No transactions yet.",
    "wallet.success": "Success",
    "wallet.pending": "Pending",
    "wallet.recent": "Recent Transactions",
    "wallet.updating": "Updating…",
    "wallet.showing": "Showing {shown} of {total}",
    "wallet.scrollMore": "· scroll for more",
    "wallet.col.date": "Date",
    "wallet.col.type": "Type",
    "wallet.col.amount": "Amount",
    "wallet.col.status": "Status",
    "deposit.tab": "DEPOSIT",
    "deposit.withdrawTab": "WITHDRAW",
    "deposit.historyTab": "HISTORY",
    "deposit.method": "DEPOSIT METHOD",
    "deposit.cashoutMethod": "CASHOUT METHOD",
    "deposit.title": "DEPOSIT",
    "deposit.withdrawTitle": "WITHDRAW",
    "deposit.historyTitle": "HISTORY",
    "deposit.sub": "Add funds to your wallet quickly and securely.",
    "deposit.withdrawSub": "Request a withdrawal from your wallet.",
    "deposit.historySub": "Review your recent deposit and withdraw requests.",
    "deposit.amount": "AMOUNT (MMK)",
    "deposit.minMax": "Min: {min} MMK | Max: {max} MMK",
    "deposit.walletApprox": " · Wallet ≈ {balance} MMK",
    "deposit.loadingMethods": "Loading methods…",
    "deposit.noMethods": "No methods from agent",
    "deposit.phone": "PHONE NUMBER",
    "deposit.accountName": "ACCOUNT NAME",
    "deposit.accountNamePh": "Name on KBZPay / Wave account",
    "deposit.txnNo": "TRANSACTION NO",
    "deposit.txnNoPh": "Enter transaction number",
    "deposit.submit": "SUBMIT REQUEST",
    "deposit.submitCashout": "SUBMIT CASHOUT",
    "deposit.submitting": "SUBMITTING…",
    "deposit.infoTitle": "DEPOSIT INFORMATION",
    "deposit.withdrawInfoTitle": "WITHDRAW INFORMATION",
    "deposit.processing": "Processing Time",
    "deposit.withinHour": "Within an hour",
    "deposit.dailyLimit": "Daily Limit",
    "deposit.amountRange": "Amount Range",
    "deposit.agentMethod": "Agent method",
    "deposit.allowedMethod": "Allowed method",
    "deposit.infoHint": "Transfer MMK to the phone number and submit your transaction number. Balance updates after your agent approves.",
    "deposit.withdrawHint": "Only cash balance can be withdrawn. Daily login & quest bonuses are play-only (bet only) and cannot be cashed out.",
    "deposit.pending": "PENDING REQUESTS",
    "deposit.pendingWithdraws": "PENDING WITHDRAWS",
    "deposit.viewHistory": "View All History →",
    "deposit.noPending": "No pending requests.",
    "deposit.noHistory": "No payment history yet.",
    "deposit.showing": "Showing {shown} of {total}",
    "deposit.scrollMore": " · scroll for more",
    "deposit.loadingMore": "Loading more…",
    "deposit.scrollHint": "Scroll for more",
    "deposit.col.txn": "TRANSACTION NO",
    "deposit.col.date": "DATE & TIME",
    "deposit.col.method": "METHOD",
    "deposit.col.amount": "AMOUNT (MMK)",
    "deposit.col.status": "STATUS",
    "deposit.col.action": "ACTION",
    "deposit.col.type": "TYPE",
    "deposit.col.details": "DETAILS",
    "deposit.type.cashout": "cashout",
    "deposit.type.deposit": "deposit",
    "deposit.cancel": "Cancel",
    "deposit.status.pending": "PENDING",
    "deposit.status.approved": "APPROVED",
    "deposit.status.rejected": "REJECTED",
    "deposit.status.cancelled": "CANCELLED",
    "deposit.err.amount": "Please enter a valid amount.",
    "deposit.err.range": "Amount must be between {min} and {max} MMK.",
    "deposit.err.noMethod": "No payment methods from your agent yet. Ask your agent to add one.",
    "deposit.err.accountName": "Enter the account holder name for cashout.",
    "deposit.err.phone": "Enter a valid phone number for cashout.",
    "deposit.err.txnNo": "Transaction No is required.",
    "deposit.err.submitDeposit": "Could not submit deposit request. Please try again.",
    "deposit.err.submitWithdraw": "Could not submit withdraw request. Please try again.",
    "deposit.ok.deposit": "Deposit request submitted. Waiting for agent approval.",
    "deposit.ok.withdraw": "Withdraw request submitted. Waiting for agent approval.",
    "deposit.ok.cancelled": "Request cancelled.",
    "deposit.side.userWallet": "USER WALLET",
    "deposit.side.cash": "CASH (WITHDRAWABLE)",
    "deposit.side.bonus": "PLAY BONUS",
    "deposit.side.bonusHint": "Bet only · daily login & quests · not withdrawable",
    "deposit.side.deposit": "Deposit",
    "deposit.side.withdraw": "Withdraw",
    "deposit.side.history": "History",
    "deposit.side.transactions": "Transactions",
    "deposit.side.safe": "Your funds are safe and secure with Shwe Dunn Casino.",
    "deposit.footer.copy": "© 2025 Shwe Dunn Casino. All rights reserved.",
    "deposit.footer.legal": "Licensed & Regulated | 18+ | Play Responsibly",
    "lang.label": "Language",
    "common.refresh": "REFRESH",
    "common.retry": "Retry"
};
const mm = {
    "nav.home": "ပင်မ",
    "nav.casino": "ကာစီနို",
    "nav.liveCasino": "တိုက်ရိုက် ကာစီနို",
    "nav.slots": "စလော့",
    "nav.promotions": "ပရိုမိုးရှင်း",
    "nav.vip": "VIP",
    "nav.about": "အကြောင်း",
    "lobby.nav.games": "ဂိမ်းများ",
    "lobby.nav.quests": "အပိူဘောနပ်စ်",
    "lobby.nav.bigWins": "အနိူင်များ",
    "lobby.nav.announce": "အသိပေးချက်များ",
    "lobby.nav.wallet": "မှတ်တမ်း",
    "lobby.nav.deposit": "ငွေသွင်း/ငွေထုတ်",
    "lobby.nav.profile": "ပရိုဖိုင်",
    "lobby.nav.gamesShort": "ဂိမ်းများ",
    "lobby.nav.questsShort": "အပိူဘောနပ်စ်",
    "lobby.nav.bigWinsShort": "အနိူင်များ",
    "lobby.nav.announceShort": "အသိပေးချက်များ",
    "lobby.nav.walletShort": "မှတ်တမ်း",
    "lobby.nav.depositShort": "ငွေသွင်း/ငွေထုတ်",
    "lobby.showBalance": "လက်ကျန်ပြရန်",
    "lobby.hideBalance": "လက်ကျန်ဖျောက်ရန်",
    "cat.slots": "စလော့",
    "cat.live": "တိုက်ရိုက် ကာစီနို",
    "cat.jackpot": "ဂျက်ပေါ့",
    "cat.popular": "လူကြိုက်များသော",
    "cat.search": "ဂိမ်းရှာရန်...",
    "login.brandSub": "အွန်လိုင်း ကာစီနို",
    "login.playAt": "ကစားရန်",
    "login.tagline": "ယုံကြည်ရသော ကာစီနို အတွေ့အကြုံ။ ကြီးမားသော အနိုင်များ။",
    "login.tagline2": "အစစ်အမှန် ဆုလက်ဆောင်များ။",
    "login.trust.secure": "၁၀၀% လုံခြုံ",
    "login.trust.secureDesc": "လုံခြုံရေးကို ဦးစားပေးသည်",
    "login.trust.payouts": "ငွေထုတ် မြန်",
    "login.trust.payoutsDesc": "ယုံကြည်ရသော ငွေထုတ်ခြင်း",
    "login.trust.licensed": "လိုင်စင်ရ",
    "login.trust.licensedDesc": "တရားမျှတစွာ ကစားပါ",
    "login.trust.support": "၂၄/၇ အကူအညီ",
    "login.trust.supportDesc": "ကူညီရန် အသင့်ရှိသည်",
    "login.welcome": "ပြန်လည် ကြိုဆိုပါသည်",
    "login.welcomeSub": "အနိုင်ဆက်ယူရန် ဝင်ရောက်ပါ။",
    "login.username": "အသုံးပြုသူအမည်",
    "login.usernamePh": "အသုံးပြုသူအမည် ရိုက်ထည့်ပါ",
    "login.password": "စကားဝှက်",
    "login.passwordPh": "စကားဝှက် ရိုက်ထည့်ပါ",
    "login.showPassword": "စကားဝှက် ပြပါ",
    "login.hidePassword": "စကားဝှက် ဖုံးပါ",
    "login.remember": "မှတ်ထားရန်",
    "login.resetHint": "စကားဝှက် ပြန်သတ်မှတ်ရန် အကူအညီကို ဆက်သွယ်ပါ",
    "login.signIn": "ဝင်ရောက်ရန်",
    "login.signingIn": "ဝင်နေသည်…",
    "login.newUser": "Shwe Dunn အသစ်လား?",
    "login.registerTg": "Telegram ဖြင့် မှတ်ပုံတင်ရန် →",
    "login.askAgent": "မှတ်ပုံတင် လင့်ခ်အတွက် သင့်အေးဂျင့်ကို မေးပါ။",
    "login.footer": "တာဝန်ရှိရှိ ကစားပါ။ ၁၈ နှစ်အထက်သာ။ | Shwe Dunn Online Casino သည် ဖျော်ဖြေရေးအတွက်သာ ဖြစ်သည်။",
    "login.err.generic": "ဝင်ရောက်မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပါ။",
    "login.err.unreachable": "API ချိတ်ဆက်မရပါ။ Backend ဖွင့်ထားပါသလား?",
    "login.err.invalid": "အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေသည်",
    "login.err.noRefresh": "Login တုံ့ပြန်မှုတွင် refresh token မပါပါ။ API ကို အပ်ဒိတ်လုပ်ပါ။",
    "profile.account": "အကောင့်",
    "profile.edit": "ပြင်ရန်",
    "profile.username": "အသုံးပြုသူအမည်",
    "profile.balance": "လက်ကျန်",
    "profile.bonus": "ဘောနပ်စ်",
    "profile.total": "စုစုပေါင်း",
    "profile.password": "စကားဝှက်",
    "profile.newPasswordPh": "စကားဝှက်အသစ်",
    "profile.cancel": "ပယ်ဖျက်",
    "profile.save": "သိမ်းရန်",
    "profile.saving": "သိမ်းနေသည်…",
    "profile.openWallet": "ပိုက်ဆံအိတ် ဖွင့်ရန်",
    "profile.signOut": "ထွက်ရန်",
    "profile.pwMin": "စကားဝှက် အနည်းဆုံး ၆ လုံး ရှိရမည်။",
    "profile.pwOk": "စကားဝှက် ပြောင်းပြီးပါပြီ။",
    "profile.pwFail": "စကားဝှက် ပြင်၍မရပါ။",
    "bigWins.title": "သင်၏ jack pot အနိုင်မှတ်တမ်းများ",
    "bigWins.sub": "အနိုင်မှတ်တမ်း · ရက်စွဲ၊ ဂိမ်း၊ ပမာဏ",
    "bigWins.total": "· စုစုပေါင်း {total}",
    "bigWins.refreshing": "· ပြန်လည်တင်နေသည်…",
    "bigWins.refresh": "ပြန်တင်ရန်",
    "bigWins.empty": "jack pot အနိုင် မရှိသေးပါ။ ဆက်ကစားပါ!",
    "bigWins.retry": "ထပ်ကြိုးစားရန်",
    "bigWins.loadFail": "အနိုင်မှတ်တမ်း မတင်နိုင်ပါ။",
    "bigWins.col.date": "ရက်စွဲ / အချိန်",
    "bigWins.col.game": "ဂိမ်း",
    "bigWins.col.winMmk": "အနိုင် ကျပ်",
    "bigWins.col.winUsd": "အနိုင် USD",
    "bigWins.col.detail": "အသေးစိတ်",
    "quests.title": "အပိူဘောနပ်စ်များ",
    "quests.empty": "ယခု အပိူဘောနပ်စ် မရှိသေးပါ။",
    "quests.claimFail": "ရယူ၍မရပါ",
    "quests.claimed": "{amount} ကျပ် ကစားဘောနပ်စ် ရယူပြီး",
    "announce.title": "အသိပေးချက်များ",
    "announce.notifsTitle": "အသိပေးချက်များ",
    "announce.listTitle": "ကြေညာချက်များ",
    "announce.loading": "ကြေညာချက်များ တင်နေသည်…",
    "announce.caughtUp": "အားလုံး ဖတ်ပြီးပါပြီ",
    "announce.new": "အသစ် {count} ခု",
    "announce.andNotifs": "· ကြေညာချက်နှင့် အသိပေးချက်များ",
    "announce.empty": "ကြေညာချက် မရှိသေးပါ",
    "announce.emptyNotifs": "အသိပေးချက် မရှိသေးပါ",
    "announce.loadFail": "တင်၍မရပါ",
    "announce.readAll": "အားလုံး ဖတ်ပြီးဟု မှတ်မည်",
    "wallet.title": "မှတ်တမ်း",
    "wallet.available": "ရနိုင်သော လက်ကျန်",
    "wallet.pendingDep": "စောင့်ဆိုင်း ငွေသွင်းမှုများ",
    "wallet.pendingWd": "စောင့်ဆိုင်း ငွေထုတ်မှုများ",
    "wallet.history": "မှတ်တမ်း",
    "wallet.deposit": "ငွေသွင်းမှုများ",
    "wallet.withdraw": "ငွေထုတ်မှုများ",
    "wallet.empty": "ငွေသွင်း/ငွေထုတ်မှုများ မရှိသေးပါ။",
    "wallet.success": "အောင်မြင်",
    "wallet.pending": "စောင့်ဆိုင်း",
    "wallet.recent": "လတ်တလော ငွေလွှဲများ",
    "wallet.updating": "အပ်ဒိတ်လုပ်နေသည်…",
    "wallet.showing": "{shown} / {total} ပြသနေသည်",
    "wallet.scrollMore": "· နောက်ထပ်အတွက် scroll",
    "wallet.col.date": "ရက်စွဲ",
    "wallet.col.type": "အမျိုးအစား",
    "wallet.col.amount": "ပမာဏ",
    "wallet.col.status": "အခြေအနေ",
    "deposit.tab": "ငွေသွင်း",
    "deposit.withdrawTab": "ငွေထုတ်",
    "deposit.historyTab": "မှတ်တမ်း",
    "deposit.method": "ငွေသွင်းနည်းလမ်း",
    "deposit.cashoutMethod": "ငွေထုတ်နည်းလမ်း",
    "deposit.title": "ငွေသွင်း",
    "deposit.withdrawTitle": "ငွေထုတ်",
    "deposit.historyTitle": "မှတ်တမ်း",
    "deposit.sub": "သင့်အကောင့်ထဲသိူ့ လျင်မြန်လုံခြုံစွာ ငွေသွင်းပါ။",
    "deposit.withdrawSub": "ပိုက်ဆံအိတ်မှ ငွေထုတ်ရန် တောင်းဆိုပါ။",
    "deposit.historySub": "ငွေသွင်း/ငွေထုတ် တောင်းဆိုမှုများကို ကြည့်ရှုပါ။",
    "deposit.amount": "ပမာဏ (ကျပ်)",
    "deposit.minMax": "အနည်းဆုံး: {min} ကျပ် | အများဆုံး: {max} ကျပ်",
    "deposit.walletApprox": " · ပိုက်ဆံအိတ် ≈ {balance} ကျပ်",
    "deposit.loadingMethods": "နည်းလမ်းများ တင်နေသည်…",
    "deposit.noMethods": "အေးဂျင့်ထံမှ နည်းလမ်း မရှိသေး",
    "deposit.phone": "ဖုန်းနံပါတ်",
    "deposit.accountName": "အကောင့်အမည်",
    "deposit.accountNamePh": "KBZPay / Wave အကောင့်အမည်",
    "deposit.txnNo": "ငွေလွှဲပြေစာနံပါတ်",
    "deposit.txnNoPh": "ငွေလွှဲနံပါတ် ထည့်ပါ",
    "deposit.submit": "တောင်းဆိုမှု တင်မည်",
    "deposit.submitCashout": "ငွေထုတ် တင်မည်",
    "deposit.submitting": "တင်နေသည်…",
    "deposit.infoTitle": "ငွေသွင်း အချက်အလက်",
    "deposit.withdrawInfoTitle": "ငွေထုတ် အချက်အလက်",
    "deposit.processing": "လုပ်ဆောင်ချိန်",
    "deposit.withinHour": "တစ်နာရီအတွင်း",
    "deposit.dailyLimit": "နေ့စဉ် ကန့်သတ်ချက်",
    "deposit.amountRange": "ပမာဏ အပိုင်းအခြား",
    "deposit.agentMethod": "အေးဂျင့် နည်းလမ်း",
    "deposit.allowedMethod": "ခွင့်ပြု နည်းလမ်း",
    "deposit.infoHint": "ဖုန်းနံပါတ်သို့ ကျပ် လွှဲပြီး ငွေလွှဲနံပါတ် တင်ပါ။ အေးဂျင့် များစစ်ဆေးအတည်ပြုပေးပါမည်",
    "deposit.withdrawHint": "ငွေသားလက်ကျန်သာ ထုတ်နိုင်သည်။ နေ့စဉ်ဝင်/တာစ့် ဘောနပ်စ်များသည် ကစားရန်သာဖြစ်ပြီး ငွေထုတ်မရပါ။",
    "deposit.pending": "စောင့်ဆိုင်း တောင်းဆိုမှုများ",
    "deposit.pendingWithdraws": "စောင့်ဆိုင်း ငွေထုတ်များ",
    "deposit.viewHistory": "မှတ်တမ်းအားလုံး →",
    "deposit.noPending": "စောင့်ဆိုင်း တောင်းဆိုမှု မရှိပါ။",
    "deposit.noHistory": "ငွေလွှဲမှတ်တမ်း မရှိသေးပါ။",
    "deposit.showing": "{shown} / {total} ပြသနေသည်",
    "deposit.scrollMore": " · နောက်ထပ်အတွက် scroll",
    "deposit.loadingMore": "နောက်ထပ် တင်နေသည်…",
    "deposit.scrollHint": "နောက်ထပ်အတွက် scroll",
    "deposit.col.txn": "ငွေလွှဲနံပါတ်",
    "deposit.col.date": "ရက်စွဲနှင့် အချိန်",
    "deposit.col.method": "နည်းလမ်း",
    "deposit.col.amount": "ပမာဏ (ကျပ်)",
    "deposit.col.status": "အခြေအနေ",
    "deposit.col.action": "လုပ်ဆောင်မှု",
    "deposit.col.type": "အမျိုးအစား",
    "deposit.col.details": "အသေးစိတ်",
    "deposit.type.cashout": "ငွေထုတ်",
    "deposit.type.deposit": "ငွေသွင်း",
    "deposit.cancel": "ပယ်ဖျက်",
    "deposit.status.pending": "စောင့်ဆိုင်း",
    "deposit.status.approved": "အတည်ပြု",
    "deposit.status.rejected": "ငြင်းပယ်",
    "deposit.status.cancelled": "ပယ်ဖျက်",
    "deposit.err.amount": "မှန်ကန်သော ပမာဏ ထည့်ပါ။",
    "deposit.err.range": "ပမာဏသည် {min} နှင့် {max} ကျပ် အကြား ရှိရပါမည်။",
    "deposit.err.noMethod": "အေးဂျင့်ထံမှ ငွေလွှဲနည်းလမ်း မရှိသေးပါ။ ထည့်ပေးရန် တောင်းဆိုပါ။",
    "deposit.err.accountName": "ငွေထုတ်အတွက် အကောင့်ပိုင်ရှင်အမည် ထည့်ပါ။",
    "deposit.err.phone": "ငွေထုတ်အတွက် မှန်ကန်သော ဖုန်းနံပါတ် ထည့်ပါ။",
    "deposit.err.txnNo": "ငွေလွှဲနံပါတ် လိုအပ်ပါသည်။",
    "deposit.err.submitDeposit": "ငွေသွင်း တောင်းဆိုမှု မတင်နိုင်ပါ။ ထပ်ကြိုးစားပါ။",
    "deposit.err.submitWithdraw": "ငွေထုတ် တောင်းဆိုမှု မတင်နိုင်ပါ။ ထပ်ကြိုးစားပါ။",
    "deposit.ok.deposit": "ငွေသွင်း တောင်းဆိုမှု တင်ပြီးပါပြီ။ အေးဂျင့် အတည်ပြုရန် စောင့်ပါ။",
    "deposit.ok.withdraw": "ငွေထုတ် တောင်းဆိုမှု တင်ပြီးပါပြီ။ အေးဂျင့် အတည်ပြုရန် စောင့်ပါ။",
    "deposit.ok.cancelled": "တောင်းဆိုမှု ပယ်ဖျက်ပြီးပါပြီ။",
    "deposit.side.userWallet": "သင့်လက်ကျန်",
    "deposit.side.cash": "ငွေသား (ထုတ်ယူနိူင်သောပမာဏ)",
    "deposit.side.bonus": "ကစားရန်ဘောနပ်စ်",
    "deposit.side.bonusHint": "ဘောနပ်စ်နှင့်အပိူဘောနပ်စ်စုစုပေါင်း (ကစားရန်သာရမည်)",
    "deposit.side.deposit": "ငွေသွင်း",
    "deposit.side.withdraw": "ငွေထုတ်",
    "deposit.side.history": "မှတ်တမ်း",
    "deposit.side.transactions": "ငွေလွှဲများ",
    "deposit.side.safe": "သင့်ငွေများကို Shwe Dunn Casino တွင် လုံခြုံစွာ ထိန်းသိမ်းထားပါသည်။",
    "deposit.footer.copy": "© 2025 Shwe Dunn Casino. မူပိုင်ခွင့်အားလုံး ရှိသည်။",
    "deposit.footer.legal": "လိုင်စင်ရ | ၁၈+ | တာဝန်ရှိရှိ ကစားပါ",
    "lang.label": "ဘာသာစကား",
    "common.refresh": "ပြန်တင်ရန်",
    "common.retry": "ထပ်ကြိုးစားရန်"
};
const catalogs = {
    en,
    mm
};
function translate(locale, key) {
    var _catalogs_locale;
    var _catalogs_locale_key, _ref;
    return (_ref = (_catalogs_locale_key = (_catalogs_locale = catalogs[locale]) === null || _catalogs_locale === void 0 ? void 0 : _catalogs_locale[key]) !== null && _catalogs_locale_key !== void 0 ? _catalogs_locale_key : catalogs.en[key]) !== null && _ref !== void 0 ? _ref : key;
}
function translateVars(locale, key, vars) {
    return translate(locale, key).replace(/\{(\w+)\}/g, (_, k)=>vars[k] !== undefined ? String(vars[k]) : "{".concat(k, "}"));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useT.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useT",
    ()=>useT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/messages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useT() {
    _s();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "useT.useAppSelector[locale]": (s)=>s.locale.locale
    }["useT.useAppSelector[locale]"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useT.useCallback": (key, vars)=>vars ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translateVars"])(locale, key, vars) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translate"])(locale, key)
    }["useT.useCallback"], [
        locale
    ]);
}
_s(useT, "MWbtQO64L6/kW38qCJMXLpYhNSQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/locale/LanguageSwitcher.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageSwitcher",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/locale/localeSlice.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function LanguageSwitcher(param) {
    let { tone = "light", className = "" } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "LanguageSwitcher.useAppSelector[locale]": (s)=>s.locale.locale
    }["LanguageSwitcher.useAppSelector[locale]"]);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const listId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localeMeta"])(locale);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageSwitcher.useEffect": ()=>{
            if (!open) return;
            function onDoc(e) {
                var _rootRef_current;
                if (!((_rootRef_current = rootRef.current) === null || _rootRef_current === void 0 ? void 0 : _rootRef_current.contains(e.target))) setOpen(false);
            }
            function onKey(e) {
                if (e.key === "Escape") setOpen(false);
            }
            document.addEventListener("mousedown", onDoc);
            document.addEventListener("keydown", onKey);
            return ({
                "LanguageSwitcher.useEffect": ()=>{
                    document.removeEventListener("mousedown", onDoc);
                    document.removeEventListener("keydown", onKey);
                }
            })["LanguageSwitcher.useEffect"];
        }
    }["LanguageSwitcher.useEffect"], [
        open
    ]);
    function pick(next) {
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLocale"])(next));
        setOpen(false);
    }
    const btn = tone === "dark" ? "border-[#d4af37]/45 bg-black/35 text-[#e8c547] hover:border-[#d4af37] hover:bg-black/50" : "border-[#d4af37]/55 bg-white/85 text-[#2b1d08] hover:border-[#c49a2a] hover:bg-white";
    const menu = tone === "dark" ? "border-[#d4af37]/35 bg-[#0a1612] text-[#f5efe0]" : "border-[#e7cf8f] bg-white text-[#2b1d08]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "relative ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-haspopup": "listbox",
                "aria-expanded": open,
                "aria-controls": listId,
                onClick: ()=>setOpen((v)=>!v),
                className: "inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] shadow-sm transition sm:px-3 sm:py-2 sm:text-[0.78rem] ".concat(btn),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: current.flagSrc,
                        alt: "",
                        width: 22,
                        height: 14,
                        className: "h-3.5 w-[22px] rounded-[2px] object-cover"
                    }, void 0, false, {
                        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: current.short
                    }, void 0, false, {
                        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 12 12",
                        className: "h-3 w-3 opacity-70 transition ".concat(open ? "rotate-180" : ""),
                        "aria-hidden": true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M2.5 4.5 6 8l3.5-3.5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.6",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }, void 0, false, {
                            fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                id: listId,
                role: "listbox",
                "aria-label": t("lang.label"),
                className: "absolute right-0 z-50 mt-1.5 min-w-[10.5rem] overflow-hidden rounded-xl border py-1 shadow-lg ".concat(menu),
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LOCALES"].map((item)=>{
                    const active = item.id === locale;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        role: "option",
                        "aria-selected": active,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>pick(item.id),
                            className: "flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition ".concat(active ? tone === "dark" ? "bg-[#d4af37]/18 text-[#e8c547]" : "bg-[#fdf3d7] text-[#8a6410]" : tone === "dark" ? "hover:bg-white/5" : "hover:bg-[#faf6ea]"),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: item.flagSrc,
                                    alt: "",
                                    width: 24,
                                    height: 16,
                                    className: "h-4 w-6 rounded-[2px] object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                                    lineNumber: 114,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium",
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                                    lineNumber: 121,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                            lineNumber: 101,
                            columnNumber: 17
                        }, this)
                    }, item.id, false, {
                        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                        lineNumber: 100,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                lineNumber: 91,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s(LanguageSwitcher, "hlCp7Jt3hyPqoanJfC1KuA1JSkY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = LanguageSwitcher;
var _c;
__turbopack_context__.k.register(_c, "LanguageSwitcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/LobbyHeader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LobbyHeader",
    ()=>LobbyHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money-format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$locale$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/locale/LanguageSwitcher.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const NAV = [
    {
        key: "games",
        labelKey: "lobby.nav.games",
        shortKey: "lobby.nav.gamesShort",
        href: "/games"
    },
    {
        key: "quests",
        labelKey: "lobby.nav.quests",
        shortKey: "lobby.nav.questsShort",
        href: "/quests"
    },
    {
        key: "big-wins",
        labelKey: "lobby.nav.bigWins",
        shortKey: "lobby.nav.bigWinsShort",
        href: "/big-wins"
    },
    {
        key: "announcements",
        labelKey: "lobby.nav.announce",
        shortKey: "lobby.nav.announceShort",
        href: "/announcements"
    },
    {
        key: "wallet",
        labelKey: "lobby.nav.wallet",
        shortKey: "lobby.nav.walletShort",
        href: "/wallet"
    },
    {
        key: "deposit",
        labelKey: "lobby.nav.deposit",
        shortKey: "lobby.nav.depositShort",
        href: "/deposit"
    }
];
function LobbyHeader(param) {
    let { active = "games", balanceUsd = "0", mmkPerUsd = "4500", tone = "light" } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const [hidden, setHidden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const mmk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMmk"])(balanceUsd, mmkPerUsd);
    const dark = tone === "dark";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "w-full border-b backdrop-blur ".concat(dark ? "border-[#d4af37]/25 bg-black/80 shadow-[0_2px_24px_rgba(0,0,0,0.45)]" : "border-[#e7cf8f] bg-white/90 shadow-[0_2px_18px_rgba(138,100,16,0.07)]"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex h-[84px] w-full max-w-[1440px] items-center gap-1.5 px-2 sm:h-[96px] sm:gap-2 sm:px-3 lg:gap-3 lg:px-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/games",
                        className: "flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: "/brand/sd-logo-gold.png",
                                alt: "Shwe Dunn",
                                width: 72,
                                height: 72,
                                className: "h-[48px] w-[48px] object-contain sm:h-[60px] sm:w-[60px]",
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hidden font-[family-name:var(--font-cinzel)] text-[1.2rem] font-semibold tracking-[0.1em] 2xl:block 2xl:text-[1.55rem] ".concat(dark ? "text-[#e8c547]" : "text-[#2b1d08]"),
                                children: "SHWE DUNN"
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Main",
                        className: "hidden min-w-0 flex-1 items-center justify-center md:flex",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex max-w-full flex-nowrap items-center justify-center gap-0.5 overflow-x-auto rounded-full border p-1 [scrollbar-width:none] lg:gap-1 lg:p-1.5 [&::-webkit-scrollbar]:hidden ".concat(dark ? "border-[#d4af37]/30 bg-[#141414]/90" : "border-[#f0e2bc] bg-[#fffaf0]/80"),
                            children: NAV.map((item)=>{
                                const isActive = item.key === active;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    className: "shrink-0 whitespace-nowrap rounded-full px-2 py-1.5 text-[0.78rem] font-semibold leading-tight tracking-normal transition lg:px-2.5 lg:py-1.5 lg:text-[0.88rem] xl:px-3 xl:text-[0.92rem] ".concat(isActive ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_12px_rgba(196,154,42,0.35)]" : dark ? "text-[#c4b48a] hover:bg-[#d4af37]/15 hover:text-[#e8c547]" : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "xl:hidden",
                                            children: t(item.shortKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 138,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "hidden xl:inline",
                                            children: t(item.labelKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 139,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, item.key, true, {
                                    fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                    lineNumber: 127,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$locale$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LanguageSwitcher"], {
                                tone: dark ? "dark" : "light"
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 rounded-full border px-2 py-1.5 sm:gap-1.5 sm:px-3 sm:py-2 ".concat(dark ? "border-[#d4af37]/45 bg-[#1a160c]/90 shadow-[0_4px_14px_rgba(0,0,0,0.35)]" : "border-[#b8922a]/40 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] shadow-[0_4px_14px_rgba(196,154,42,0.28)]"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.78rem] font-extrabold tabular-nums tracking-wide sm:text-[0.88rem] ".concat(dark ? "text-[#e8c547]" : "text-[#1a1205]"),
                                        children: hidden ? "••••" : "".concat(mmk, " MMK")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": hidden ? t("lobby.showBalance") : t("lobby.hideBalance"),
                                        onClick: ()=>setHidden((v)=>!v),
                                        className: dark ? "text-[#e8c547]/80 hover:text-[#e8c547]" : "text-[#1a1205]/80 hover:text-[#1a1205]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EyeIcon, {
                                            open: !hidden
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 174,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 162,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/profile",
                                "aria-current": active === "profile" ? "page" : undefined,
                                className: "inline-flex items-center gap-1 rounded-full border px-2 py-1.5 text-[0.7rem] font-semibold tracking-normal transition sm:px-2.5 sm:py-2 sm:text-[0.75rem] ".concat(active === "profile" ? dark ? "border-[#c49a2a] bg-[#d4af37]/20 text-[#e8c547]" : "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08]" : dark ? "border-[#d4af37]/40 bg-[#141414] text-[#e8c547] hover:border-[#d4af37] hover:bg-[#1a160c]" : "border-[#d9b64f] bg-white text-[#8a6410] hover:border-[#c49a2a] hover:bg-[#fdf3d7]"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProfileIcon, {}, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden lg:inline",
                                        children: t("lobby.nav.profile")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 192,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Mobile",
                className: "flex gap-1.5 overflow-x-auto px-3 py-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden ".concat(dark ? "border-t border-[#d4af37]/20" : "border-t border-[#f0e2bc]"),
                children: NAV.map((item)=>{
                    const isActive = item.key === active;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item.href,
                        className: "shrink-0 rounded-full px-3 py-1.5 font-[family-name:var(--font-cinzel)] text-[0.86rem] font-semibold tracking-[0.04em] transition ".concat(isActive ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]" : dark ? "border border-[#d4af37]/30 bg-[#141414] text-[#c4b48a]" : "border border-[#f0e2bc] bg-white/70 text-[#6f6046]"),
                        children: t(item.shortKey)
                    }, item.key, false, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 206,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
_s(LobbyHeader, "ab/yJ2rxBCZ0OdiVQEimiVeYnMk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c = LobbyHeader;
function ProfileIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 19.5c1.6-3.2 4.1-4.8 7-4.8s5.4 1.6 7 4.8"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
_c1 = ProfileIcon;
function EyeIcon(param) {
    let { open } = param;
    if (open) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                    lineNumber: 255,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                    lineNumber: 256,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
            lineNumber: 246,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m4 4 16 16"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 271,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 261,
        columnNumber: 5
    }, this);
}
_c2 = EyeIcon;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "LobbyHeader");
__turbopack_context__.k.register(_c1, "ProfileIcon");
__turbopack_context__.k.register(_c2, "EyeIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/LobbyShell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LobbyShell",
    ()=>LobbyShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function LobbyShell(param) {
    let { children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-screen w-full text-[#f5efe0]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "fixed inset-0 z-0 bg-[#0a0a0a]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/brand/login-bg-white-gold.jpg",
                        alt: "",
                        className: "h-full w-full object-cover opacity-[0.14] brightness-[0.55] contrast-125 saturate-75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/LobbyShell.tsx",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.10),transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.88)_45%,rgba(0,0,0,0.94)_100%)]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/LobbyShell.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/LobbyShell.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex min-h-screen flex-col",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyShell.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyShell.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = LobbyShell;
var _c;
__turbopack_context__.k.register(_c, "LobbyShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/CategorySearchBar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CategorySearchBar",
    ()=>CategorySearchBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const CATEGORIES = [
    {
        key: "slots",
        labelKey: "cat.slots"
    },
    {
        key: "live",
        labelKey: "cat.live"
    },
    {
        key: "jackpot",
        labelKey: "cat.jackpot"
    },
    {
        key: "popular",
        labelKey: "cat.popular"
    }
];
function CategorySearchBar(param) {
    let { category, search, onCategoryChange, onSearchChange } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex w-full flex-col gap-3 rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 p-2.5 shadow-[0_8px_26px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center sm:justify-between sm:gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-1.5 sm:gap-2",
                children: CATEGORIES.map((c)=>{
                    const active = c.key === category;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onCategoryChange(c.key),
                        className: "rounded-full px-4 py-2 text-[0.95rem] font-bold tracking-[0.02em] transition sm:text-[1rem] ".concat(active ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_4px_14px_rgba(196,154,42,0.35)]" : "text-[#c4b48a] hover:bg-[#d4af37]/12 hover:text-[#e8c547]"),
                        children: t(c.labelKey)
                    }, c.key, false, {
                        fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                        lineNumber: 36,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full sm:max-w-sm lg:max-w-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d4af37]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {}, void 0, false, {
                            fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: search,
                        onChange: (e)=>onSearchChange(e.target.value),
                        placeholder: t("cat.search"),
                        className: "w-full rounded-full border border-[#d4af37]/30 bg-[#0c0c0c] py-2.5 pl-11 pr-4 text-[0.92rem] text-[#f5efe0] shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)] outline-none placeholder:text-[#7a6f58] focus:border-[#d4af37]/70"
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(CategorySearchBar, "uZyfTDL5l50aWwhHvO0Py2n2h8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c = CategorySearchBar;
function SearchIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "6.5"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m16 16 4 4"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/CategorySearchBar.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_c1 = SearchIcon;
var _c, _c1;
__turbopack_context__.k.register(_c, "CategorySearchBar");
__turbopack_context__.k.register(_c1, "SearchIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/GameCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameCard",
    ()=>GameCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
const GRADIENTS = [
    "from-[#5b2c6f] to-[#1a5276]",
    "from-[#145a32] to-[#0b5345]",
    "from-[#922b21] to-[#1b2631]",
    "from-[#7d3c98] to-[#f5b041]",
    "from-[#1a5276] to-[#154360]",
    "from-[#6c3483] to-[#c0392b]",
    "from-[#0e6655] to-[#1c2833]",
    "from-[#7b241c] to-[#4a235a]"
];
function GameCard(param) {
    let { game, index, onPlay } = param;
    const gradient = GRADIENTS[index % GRADIENTS.length];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: ()=>onPlay === null || onPlay === void 0 ? void 0 : onPlay(game),
        className: "group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#d4af37]/28 bg-[#141414] text-left shadow-[0_8px_22px_rgba(0,0,0,0.4)] transition hover:border-[#d4af37]/70 hover:shadow-[0_14px_34px_rgba(212,175,55,0.18)]",
        children: [
            game.imageUrl ? // eslint-disable-next-line @next/next/no-img-element
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: game.imageUrl,
                alt: game.title,
                className: "absolute inset-0 z-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 33,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 z-0 bg-gradient-to-br ".concat(gradient),
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 z-[1] h-1/2 bg-gradient-to-t from-black/80 via-black/45 to-transparent",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            game.isNew ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute left-2 top-2 z-[2] rounded-full bg-[#1f9d55] px-2 py-0.5 text-[0.65rem] font-bold leading-none text-white shadow",
                children: "NEW"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 51,
                columnNumber: 9
            }, this) : null,
            game.isLive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 top-2 z-[2] rounded-full bg-[#e11d48] px-2 py-0.5 text-[0.65rem] font-bold leading-none text-white shadow",
                children: "LIVE"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between gap-2 px-2.5 pb-2.5 pt-6 sm:px-3 sm:pb-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-[0.9rem] font-extrabold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] sm:text-[0.95rem]",
                                children: game.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/GameCard.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 truncate text-[0.68rem] font-bold uppercase leading-tight tracking-[0.14em] text-[#f3d67c]",
                                children: game.subtitle
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/GameCard.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/GameCard.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3 py-1.5 text-[0.72rem] font-extrabold tracking-wide text-[#2b1d08] shadow-[0_4px_12px_rgba(196,154,42,0.45)] transition group-hover:brightness-105",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 24 24",
                                className: "h-2.5 w-2.5",
                                fill: "currentColor",
                                "aria-hidden": true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M8 5.5v13l11-6.5-11-6.5Z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/GameCard.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/GameCard.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            "Play"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/GameCard.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/GameCard.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/GameCard.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c = GameCard;
var _c;
__turbopack_context__.k.register(_c, "GameCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/GameGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameGrid",
    ()=>GameGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$GameCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/GameCard.tsx [app-client] (ecmascript)");
"use client";
;
;
function GameGrid(param) {
    let { games, loading, refreshing, onPlay } = param;
    const gridClass = "grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6";
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: gridClass,
            children: Array.from({
                length: 18
            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#141414]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "aspect-[4/3] animate-pulse bg-[#1f1a12]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/GameGrid.tsx",
                        lineNumber: 25,
                        columnNumber: 13
                    }, this)
                }, i, false, {
                    fileName: "[project]/src/components/lobby/GameGrid.tsx",
                    lineNumber: 21,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/lobby/GameGrid.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this);
    }
    if (games.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl border border-[#d4af37]/28 bg-[#141414]/90 px-4 py-12 text-center text-[0.95rem] text-[#9a8a68] shadow-[0_8px_26px_rgba(0,0,0,0.35)]",
            children: "No games found."
        }, void 0, false, {
            fileName: "[project]/src/components/lobby/GameGrid.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            refreshing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute right-0 top-0 z-10 rounded-full border border-[#d4af37]/45 bg-black/80 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-[#e8c547]",
                children: "Updating…"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameGrid.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: gridClass,
                children: games.map((game, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$GameCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GameCard"], {
                        game: game,
                        index: index,
                        onPlay: onPlay
                    }, game.id, false, {
                        fileName: "[project]/src/components/lobby/GameGrid.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/GameGrid.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/GameGrid.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c = GameGrid;
var _c;
__turbopack_context__.k.register(_c, "GameGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/adsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adsApi",
    ()=>adsApi,
    "useGetPublicAdsQuery",
    ()=>useGetPublicAdsQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const adsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getPublicAds: build.query({
                query: ()=>"/ads",
                providesTags: [
                    "Ads"
                ]
            })
        })
});
const { useGetPublicAdsQuery } = adsApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/media-url.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Rewrite stored localhost media URLs to the public API base. */ __turbopack_context__.s([
    "resolveMediaUrl",
    ()=>resolveMediaUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
function resolveMediaUrl(url) {
    if (!url) return null;
    var _process_env_NEXT_PUBLIC_API_URL;
    const api = ((_process_env_NEXT_PUBLIC_API_URL = ("TURBOPACK compile-time value", "http://localhost:5001")) !== null && _process_env_NEXT_PUBLIC_API_URL !== void 0 ? _process_env_NEXT_PUBLIC_API_URL : "").replace(/\/$/, "");
    if (!api) return url;
    const m = url.match(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/media\/.+)$/i);
    if (m) return "".concat(api).concat(m[3]);
    return url;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/AdsBanner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdsBanner",
    ()=>AdsBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$adsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/adsApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$media$2d$url$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/media-url.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AdsBanner(param) {
    let { intervalMs = 5500 } = param;
    _s();
    const { data, isLoading, isError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$adsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetPublicAdsQuery"])();
    var _data_items;
    const slides = (_data_items = data === null || data === void 0 ? void 0 : data.items) !== null && _data_items !== void 0 ? _data_items : [];
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const touchX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const multi = slides.length > 1;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdsBanner.useEffect": ()=>{
            setIndex(0);
        }
    }["AdsBanner.useEffect"], [
        slides.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdsBanner.useEffect": ()=>{
            if (!multi || paused) return;
            const id = window.setInterval({
                "AdsBanner.useEffect.id": ()=>{
                    setIndex({
                        "AdsBanner.useEffect.id": (i)=>(i + 1) % slides.length
                    }["AdsBanner.useEffect.id"]);
                }
            }["AdsBanner.useEffect.id"], intervalMs);
            return ({
                "AdsBanner.useEffect": ()=>window.clearInterval(id)
            })["AdsBanner.useEffect"];
        }
    }["AdsBanner.useEffect"], [
        multi,
        paused,
        slides.length,
        intervalMs
    ]);
    function goPrev() {
        if (!multi) return;
        setIndex((i)=>(i - 1 + slides.length) % slides.length);
    }
    function goNext() {
        if (!multi) return;
        setIndex((i)=>(i + 1) % slides.length);
    }
    function onTouchStart(e) {
        var _e_changedTouches_;
        var _e_changedTouches__clientX;
        touchX.current = (_e_changedTouches__clientX = (_e_changedTouches_ = e.changedTouches[0]) === null || _e_changedTouches_ === void 0 ? void 0 : _e_changedTouches_.clientX) !== null && _e_changedTouches__clientX !== void 0 ? _e_changedTouches__clientX : null;
    }
    function onTouchEnd(e) {
        var _e_changedTouches_;
        if (touchX.current == null || !multi) return;
        var _e_changedTouches__clientX;
        const x = (_e_changedTouches__clientX = (_e_changedTouches_ = e.changedTouches[0]) === null || _e_changedTouches_ === void 0 ? void 0 : _e_changedTouches_.clientX) !== null && _e_changedTouches__clientX !== void 0 ? _e_changedTouches__clientX : touchX.current;
        const delta = x - touchX.current;
        touchX.current = null;
        if (Math.abs(delta) < 40) return;
        if (delta < 0) goNext();
        else goPrev();
    }
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "mb-3 sm:mb-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-[200px] items-center justify-center rounded-2xl border border-[#d4af37]/28 bg-[#141414]/90 shadow-[0_10px_34px_rgba(0,0,0,0.4)] sm:min-h-[280px] lg:min-h-[360px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "animate-pulse text-sm tracking-[0.14em] text-[#9a8a68]",
                    children: "Loading ads…"
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                    lineNumber: 59,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/lobby/AdsBanner.tsx",
            lineNumber: 57,
            columnNumber: 7
        }, this);
    }
    if (isError || slides.length === 0) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mb-3 sm:mb-4",
        "aria-roledescription": "carousel",
        "aria-label": "Promotions",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "group relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#141414] shadow-[0_10px_34px_rgba(0,0,0,0.45)]",
                onMouseEnter: ()=>setPaused(true),
                onMouseLeave: ()=>setPaused(false),
                onTouchStart: onTouchStart,
                onTouchEnd: onTouchEnd,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-[200px] w-full sm:h-[280px] lg:h-[360px]",
                        children: slides.map((slide, i)=>{
                            var _resolveMediaUrl;
                            return(// eslint-disable-next-line @next/next/no-img-element
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: (_resolveMediaUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$media$2d$url$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveMediaUrl"])(slide.imageUrl)) !== null && _resolveMediaUrl !== void 0 ? _resolveMediaUrl : slide.imageUrl,
                                alt: "Promotion banner",
                                className: "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ".concat(i === index ? "opacity-100" : "pointer-events-none opacity-0"),
                                draggable: false
                            }, slide.id, false, {
                                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this));
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    multi ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Previous ad",
                                onClick: goPrev,
                                className: "absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-[#e8c547] opacity-0 shadow-lg transition-all duration-500 ease-out hover:border-[#d4af37] hover:bg-black/85 group-hover:opacity-100 sm:left-3 sm:h-10 sm:w-10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    className: "h-5 w-5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M15 18l-6-6 6-6"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                        lineNumber: 117,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-label": "Next ad",
                                onClick: goNext,
                                className: "absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/50 bg-black/70 text-[#e8c547] opacity-0 shadow-lg transition-all duration-500 ease-out hover:border-[#d4af37] hover:bg-black/85 group-hover:opacity-100 sm:right-3 sm:h-10 sm:w-10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    className: "h-5 w-5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M9 18l6-6-6-6"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                        lineNumber: 136,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            multi ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex items-center justify-center gap-2",
                children: slides.map((slide, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Show ad ".concat(i + 1),
                        "aria-current": i === index ? "true" : undefined,
                        onClick: ()=>setIndex(i),
                        className: "h-2 rounded-full transition-all duration-500 ".concat(i === index ? "w-6 bg-[#d4af37]" : "w-2 bg-[#d4af37]/35 hover:bg-[#d4af37]/70")
                    }, slide.id, false, {
                        fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                        lineNumber: 146,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/AdsBanner.tsx",
                lineNumber: 144,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/AdsBanner.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s(AdsBanner, "G+wyd4WMICYJSEmCwS2ac/GBp4o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$adsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetPublicAdsQuery"]
    ];
});
_c = AdsBanner;
var _c;
__turbopack_context__.k.register(_c, "AdsBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/bonusApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bonusApi",
    ()=>bonusApi,
    "useClaimDailyLoginMutation",
    ()=>useClaimDailyLoginMutation,
    "useGetDailyLoginQuery",
    ()=>useGetDailyLoginQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const bonusApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getDailyLogin: build.query({
                query: ()=>"/bonus/daily-login",
                providesTags: [
                    "Bonus"
                ]
            }),
            claimDailyLogin: build.mutation({
                query: ()=>({
                        url: "/bonus/daily-login/claim",
                        method: "POST"
                    }),
                invalidatesTags: [
                    "Bonus",
                    "Me"
                ]
            })
        })
});
const { useGetDailyLoginQuery, useClaimDailyLoginMutation } = bonusApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/daily-login-prompt.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearDailyLoginPrompt",
    ()=>clearDailyLoginPrompt,
    "dismissClaimDate",
    ()=>dismissClaimDate,
    "readDailyLoginPrompt",
    ()=>readDailyLoginPrompt,
    "readDismissedClaimDate",
    ()=>readDismissedClaimDate,
    "saveDailyLoginPrompt",
    ()=>saveDailyLoginPrompt
]);
const KEY = "sd_daily_login_prompt";
function saveDailyLoginPrompt(status) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!(status === null || status === void 0 ? void 0 : status.canClaim)) {
        sessionStorage.removeItem(KEY);
        return;
    }
    const payload = {
        show: true,
        status: {
            canClaim: status.canClaim,
            amountMmk: status.amountMmk,
            claimDate: status.claimDate,
            timezone: status.timezone,
            playOnly: status.playOnly
        }
    };
    sessionStorage.setItem(KEY, JSON.stringify(payload));
}
function readDailyLoginPrompt() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = sessionStorage.getItem(KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}
function clearDailyLoginPrompt() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    sessionStorage.removeItem(KEY);
}
const DISMISS_KEY = "sd_daily_login_dismissed";
function readDismissedClaimDate() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return sessionStorage.getItem(DISMISS_KEY);
    } catch (e) {
        return null;
    }
}
function dismissClaimDate(claimDate) {
    if ("object" === "undefined" || !claimDate) return;
    try {
        sessionStorage.setItem(DISMISS_KEY, claimDate);
    } catch (e) {
    // ignore storage errors
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/lobby/DailyLoginClaimModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DailyLoginClaimModal",
    ()=>DailyLoginClaimModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$bonusApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/bonusApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/daily-login-prompt.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function toPrompt(status) {
    return {
        show: true,
        status: {
            canClaim: status.canClaim,
            amountMmk: status.amountMmk,
            claimDate: status.claimDate,
            timezone: status.timezone,
            playOnly: status.playOnly
        }
    };
}
function DailyLoginClaimModal() {
    _s();
    const [prompt, setPrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [done, setDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [claim, { isLoading }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$bonusApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClaimDailyLoginMutation"])();
    const { data: status } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$bonusApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetDailyLoginQuery"])();
    // Instant fallback from the login response (if any)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DailyLoginClaimModal.useEffect": ()=>{
            const p = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readDailyLoginPrompt"])();
            if ((p === null || p === void 0 ? void 0 : p.show) && p.status.canClaim) setPrompt(p);
        }
    }["DailyLoginClaimModal.useEffect"], []);
    // Server check is the source of truth once it lands
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DailyLoginClaimModal.useEffect": ()=>{
            if (!status || done) return;
            if (status.canClaim) {
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readDismissedClaimDate"])() !== status.claimDate) {
                    setPrompt(toPrompt(status));
                }
            } else {
                // Already claimed today — never show
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearDailyLoginPrompt"])();
                setPrompt(null);
            }
        }
    }["DailyLoginClaimModal.useEffect"], [
        status,
        done
    ]);
    if (!prompt) return null;
    async function onClaim() {
        setError(null);
        try {
            const res = await claim().unwrap();
            setDone("Claimed ".concat(Number(res.amountMmk).toLocaleString("en-US", {
                maximumFractionDigits: 0
            }), " MMK"));
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearDailyLoginPrompt"])();
        } catch (err) {
            var _data;
            const msg = err && typeof err === "object" && "data" in err ? (_data = err.data) === null || _data === void 0 ? void 0 : _data.message : null;
            setError(Array.isArray(msg) ? msg.join(", ") : typeof msg === "string" ? msg : "Could not claim");
        }
    }
    function onClose() {
        var _prompt_status_claimDate;
        // Don't offer again for this claimDate (next Yangon day it re-checks)
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dismissClaimDate"])((_prompt_status_claimDate = prompt === null || prompt === void 0 ? void 0 : prompt.status.claimDate) !== null && _prompt_status_claimDate !== void 0 ? _prompt_status_claimDate : status === null || status === void 0 ? void 0 : status.claimDate);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearDailyLoginPrompt"])();
        setPrompt(null);
        setDone(null);
    }
    const amountLabel = Number(prompt.status.amountMmk).toLocaleString("en-US", {
        maximumFractionDigits: 0
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-[3px]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "daily-login-title",
            className: "relative w-full max-w-[400px] pt-11",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute left-1/2 top-0 z-10 -translate-x-1/2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-[84px] w-[84px] items-center justify-center rounded-full border-2 border-[#d4af37]/55 bg-[#141414] shadow-[0_10px_28px_rgba(0,0,0,0.55)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: "/brand/sd-logo-gold.png",
                            alt: "Shwe Dunn",
                            width: 62,
                            height: 62,
                            className: "object-contain",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                            lineNumber: 112,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative overflow-hidden rounded-[22px] border border-[#d4af37]/35 bg-[#141414] shadow-[0_28px_90px_rgba(0,0,0,0.55)]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1.5 bg-[linear-gradient(90deg,#c49a2a_0%,#f6e19a_50%,#c49a2a_100%)]",
                            "aria-hidden": true
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center px-6 pb-5 pt-12 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    id: "daily-login-title",
                                    className: "font-[family-name:var(--font-cinzel)] text-[0.85rem] font-semibold tracking-[0.24em] text-[#e8c547]",
                                    children: "DAILY LOGIN BONUS"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 flex w-44 items-center gap-2.5",
                                    "aria-hidden": true,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-px flex-1 bg-[linear-gradient(90deg,transparent,#d9b64f)]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-block size-1.5 rotate-45 bg-[#c49a2a]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 139,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "h-px flex-1 bg-[linear-gradient(90deg,#d9b64f,transparent)]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 140,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, this),
                                done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#7dffa3]/40 bg-[#0f2418]",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                width: "30",
                                                height: "30",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "#7dffa3",
                                                strokeWidth: "2.4",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                "aria-hidden": true,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "m4.5 12.5 5 5 10-11"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                lineNumber: 146,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 145,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-[1.15rem] font-bold text-[#7dffa3]",
                                            children: done
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 160,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1.5 text-[0.8rem] text-[#9a8a68]",
                                            children: "Added to your play bonus balance."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 163,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#1a160c] px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.18em] text-[#e8c547]",
                                            children: "TODAY'S REWARD"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 169,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 font-[family-name:var(--font-cinzel)] text-[2.7rem] font-bold leading-none tracking-wide sm:text-[2.95rem]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "bg-[linear-gradient(180deg,#f6e19a_0%,#d4af37_55%,#a67c1a_100%)] bg-clip-text text-transparent",
                                                    children: amountLabel
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-2 text-[1.05rem] tracking-[0.16em] text-[#a67c1a]",
                                                    children: "MMK"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 172,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-5 flex flex-wrap items-center justify-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full border border-[#d4af37]/28 bg-[#1a160c] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#e8c547]",
                                                    children: "BET ONLY"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full border border-[#d4af37]/28 bg-[#1a160c] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#e8c547]",
                                                    children: "INSTANT CREDIT"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "rounded-full border border-[#d4af37]/28 bg-[#1a160c] px-3 py-1.5 text-[0.68rem] font-bold tracking-wide text-[#e8c547]",
                                                    children: "EVERY DAY"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                                    lineNumber: 188,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 181,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-4 text-[0.72rem] tracking-wide text-[#9a8a68]",
                                            children: [
                                                "Play-only bonus · cannot withdraw · resets daily (",
                                                prompt.status.timezone,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                            lineNumber: 193,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true),
                                error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-3 rounded-xl border border-[#e57373]/40 bg-[#2a1212] px-3 py-2 text-sm text-[#ff8f8f]",
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2.5 border-t border-[#d4af37]/20 bg-[#0f0f0f] px-5 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "flex-1 rounded-full border border-[#d4af37]/45 bg-transparent px-4 py-3 text-sm font-semibold tracking-[0.14em] text-[#e8c547] transition hover:bg-[#d4af37]/12",
                                    children: done ? "CLOSE" : "LATER"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                    lineNumber: 208,
                                    columnNumber: 13
                                }, this),
                                !done ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    disabled: isLoading,
                                    onClick: onClaim,
                                    className: "flex-[1.4] rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-4 py-3 text-sm font-extrabold tracking-[0.18em] text-[#2b1d08] shadow-[0_10px_28px_rgba(196,154,42,0.40)] transition hover:brightness-105 disabled:opacity-50 disabled:shadow-none",
                                    children: isLoading ? "CLAIMING…" : "CLAIM NOW"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                                    lineNumber: 216,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
            lineNumber: 104,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/lobby/DailyLoginClaimModal.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
_s(DailyLoginClaimModal, "qeho5wW+mDtB+TGQ0HVeARWrVUA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$bonusApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClaimDailyLoginMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$bonusApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetDailyLoginQuery"]
    ];
});
_c = DailyLoginClaimModal;
var _c;
__turbopack_context__.k.register(_c, "DailyLoginClaimModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/chatApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "chatApi",
    ()=>chatApi,
    "useAskFaqMutation",
    ()=>useAskFaqMutation,
    "useClearChatMutation",
    ()=>useClearChatMutation,
    "useGetChatThreadQuery",
    ()=>useGetChatThreadQuery,
    "useGetFaqsQuery",
    ()=>useGetFaqsQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const chatApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getFaqs: build.query({
                query: ()=>"/faqs",
                providesTags: [
                    "Faqs"
                ]
            }),
            getChatThread: build.query({
                query: ()=>"/chat/thread",
                providesTags: [
                    "Chat"
                ]
            }),
            askFaq: build.mutation({
                query: (body)=>({
                        url: "/chat/faq-ask",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Chat"
                ]
            }),
            clearChat: build.mutation({
                query: ()=>({
                        url: "/chat/clear",
                        method: "POST"
                    }),
                invalidatesTags: [
                    "Chat"
                ]
            })
        })
});
const { useGetFaqsQuery, useGetChatThreadQuery, useAskFaqMutation, useClearChatMutation } = chatApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/chat/FaqChatWidget.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FaqChatWidget",
    ()=>FaqChatWidget
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/chatApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const CLOSE_MS = 520;
const TYPING_MS = 1000;
const TYPE_CHAR_MS = 22;
/** Pause after answer finishes before showing FAQ chips again */ const MORE_ASKS_DELAY_MS = 800;
/** Asked (user) — light cream avatar */ function UserBubbleIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e8c547]/55 bg-[#f5efe0] text-[#b8922a] shadow-[0_0_8px_rgba(245,239,224,0.35)]",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "13",
            height: "13",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "8",
                    r: "3.6"
                }, void 0, false, {
                    fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M5.2 18.8c1.5-3.1 3.9-4.6 6.8-4.6s5.3 1.5 6.8 4.6c.2.4 0 .9-.5.9H5.7c-.5 0-.7-.5-.5-.9Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_c = UserBubbleIcon;
function BotBubbleIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_8px_rgba(138,100,16,0.18)]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: "/brand/sd-logo-gold.png",
            alt: "",
            width: 28,
            height: 28,
            className: "h-full w-full object-contain p-[3px]"
        }, void 0, false, {
            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_c1 = BotBubbleIcon;
function CheckIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M5 12.5 10 17.5 19 7",
            stroke: "currentColor",
            strokeWidth: "2.6",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_c2 = CheckIcon;
function TypingDots() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-w-0 items-start gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BotBubbleIcon, {}, void 0, false, {
                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 rounded-2xl border border-[#e7cf8f] bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(138,100,16,0.10)]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sd-faq-typing flex items-center gap-1.5",
                    "aria-label": "Support is typing",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
_c3 = TypingDots;
function TypewriterBody(param) {
    let { text, animate, onDone } = param;
    _s();
    const [shown, setShown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(animate ? "" : text);
    const doneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const onDoneRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onDone);
    onDoneRef.current = onDone;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TypewriterBody.useEffect": ()=>{
            if (!animate) {
                setShown(text);
                return;
            }
            doneRef.current = false;
            if (!text.length) {
                var _onDoneRef_current;
                setShown("");
                doneRef.current = true;
                (_onDoneRef_current = onDoneRef.current) === null || _onDoneRef_current === void 0 ? void 0 : _onDoneRef_current.call(onDoneRef);
                return;
            }
            setShown("");
            let i = 0;
            const id = window.setInterval({
                "TypewriterBody.useEffect.id": ()=>{
                    i += 1;
                    setShown(text.slice(0, i));
                    if (i >= text.length) {
                        window.clearInterval(id);
                        if (!doneRef.current) {
                            var _onDoneRef_current;
                            doneRef.current = true;
                            (_onDoneRef_current = onDoneRef.current) === null || _onDoneRef_current === void 0 ? void 0 : _onDoneRef_current.call(onDoneRef);
                        }
                    }
                }
            }["TypewriterBody.useEffect.id"], TYPE_CHAR_MS);
            return ({
                "TypewriterBody.useEffect": ()=>window.clearInterval(id)
            })["TypewriterBody.useEffect"];
        }
    }["TypewriterBody.useEffect"], [
        text,
        animate
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "sd-faq-bubble block",
        children: [
            shown,
            animate && shown.length < text.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sd-faq-caret ml-0.5 inline-block h-[0.9em] w-[2px] align-[-0.1em] bg-[#c49a2a]"
            }, void 0, false, {
                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                lineNumber: 141,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 138,
        columnNumber: 5
    }, this);
}
_s(TypewriterBody, "4mk0pp+kn6mL4jOjngzo3jPHDXA=");
_c4 = TypewriterBody;
function FaqChatWidget() {
    _s1();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])({
        "FaqChatWidget.useAppSelector[accessToken]": (s)=>s.auth.accessToken
    }["FaqChatWidget.useAppSelector[accessToken]"]);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("closed");
    /** Launcher stays hidden until the player scrolls down a little */ const [scrolledDown, setScrolledDown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [typing, setTyping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [faqsReady, setFaqsReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [faqWave, setFaqWave] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    /** Hide FAQ chips until after-answer delay completes */ const [holdingAsks, setHoldingAsks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const bottomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const closeTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const moreAsksTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const seededRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isOpen = phase === "opening" || phase === "open";
    const showPanel = phase !== "closed";
    /** True while a bot answer is still letter-typing */ const answering = messages.some((m)=>m.animate);
    /** FAQ list only after answer + 1.5s wait */ const showAsks = !typing && !answering && !holdingAsks;
    function clearMoreAsksTimer() {
        if (moreAsksTimer.current) {
            window.clearTimeout(moreAsksTimer.current);
            moreAsksTimer.current = null;
        }
    }
    function revealAsksAfterDelay() {
        clearMoreAsksTimer();
        setHoldingAsks(true);
        moreAsksTimer.current = window.setTimeout(()=>{
            setHoldingAsks(false);
            setFaqWave((n)=>n + 1);
            moreAsksTimer.current = null;
        }, MORE_ASKS_DELAY_MS);
    }
    const { data: faqsData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetFaqsQuery"])(undefined, {
        skip: !accessToken
    });
    const { data: thread } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetChatThreadQuery"])(undefined, {
        skip: !accessToken || !showPanel
    });
    const [askFaq, { isLoading }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAskFaqMutation"])();
    const [clearChat, { isLoading: clearing }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClearChatMutation"])();
    const askedFaqIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FaqChatWidget.useMemo[askedFaqIds]": ()=>{
            const ids = new Set();
            for (const m of messages){
                if (m.role === "user" && m.faqId != null) ids.add(m.faqId);
            }
            return ids;
        }
    }["FaqChatWidget.useMemo[askedFaqIds]"], [
        messages
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FaqChatWidget.useEffect": ()=>{
            if (!(thread === null || thread === void 0 ? void 0 : thread.items) || seededRef.current) return;
            seededRef.current = true;
            setMessages(thread.items.map({
                "FaqChatWidget.useEffect": (m)=>({
                        ...m,
                        animate: false
                    })
            }["FaqChatWidget.useEffect"]));
        }
    }["FaqChatWidget.useEffect"], [
        thread === null || thread === void 0 ? void 0 : thread.items
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FaqChatWidget.useEffect": ()=>{
            if (!isOpen || !showAsks) {
                if (!isOpen) setFaqsReady(false);
                return;
            }
            setFaqsReady(false);
            const t = window.setTimeout({
                "FaqChatWidget.useEffect.t": ()=>setFaqsReady(true)
            }["FaqChatWidget.useEffect.t"], 120);
            return ({
                "FaqChatWidget.useEffect": ()=>window.clearTimeout(t)
            })["FaqChatWidget.useEffect"];
        }
    }["FaqChatWidget.useEffect"], [
        isOpen,
        showAsks,
        faqWave
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FaqChatWidget.useEffect": ()=>{
            var _bottomRef_current;
            if (!showPanel) return;
            (_bottomRef_current = bottomRef.current) === null || _bottomRef_current === void 0 ? void 0 : _bottomRef_current.scrollIntoView({
                behavior: "smooth"
            });
        }
    }["FaqChatWidget.useEffect"], [
        showPanel,
        messages.length,
        typing,
        showAsks,
        faqWave
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FaqChatWidget.useEffect": ()=>{
            const onScroll = {
                "FaqChatWidget.useEffect.onScroll": ()=>setScrolledDown(window.scrollY > 300)
            }["FaqChatWidget.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "FaqChatWidget.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["FaqChatWidget.useEffect"];
        }
    }["FaqChatWidget.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FaqChatWidget.useEffect": ()=>{
            return ({
                "FaqChatWidget.useEffect": ()=>{
                    if (closeTimer.current) window.clearTimeout(closeTimer.current);
                    clearMoreAsksTimer();
                }
            })["FaqChatWidget.useEffect"];
        }
    }["FaqChatWidget.useEffect"], []);
    if (!accessToken) return null;
    function openPanel() {
        if (closeTimer.current) {
            window.clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
        setPhase("opening");
        requestAnimationFrame(()=>{
            requestAnimationFrame(()=>setPhase("open"));
        });
    }
    function closePanel() {
        setPhase("closing");
        if (closeTimer.current) window.clearTimeout(closeTimer.current);
        closeTimer.current = window.setTimeout(()=>{
            setPhase("closed");
            closeTimer.current = null;
        }, CLOSE_MS);
    }
    function togglePanel() {
        if (phase === "open" || phase === "opening") closePanel();
        else openPanel();
    }
    async function onClearChat() {
        if (clearing || typing || isLoading || answering || holdingAsks) return;
        try {
            clearMoreAsksTimer();
            await clearChat().unwrap();
            seededRef.current = true;
            setMessages([]);
            setTyping(false);
            setHoldingAsks(false);
            setFaqWave((n)=>n + 1);
        } catch (e) {
        // keep current if clear fails
        }
    }
    async function onPick(faq) {
        if (typing || isLoading || answering || holdingAsks) return;
        clearMoreAsksTimer();
        setHoldingAsks(false);
        const tempId = -Date.now();
        const optimistic = {
            id: tempId,
            role: "user",
            kind: "faq",
            faqId: faq.id,
            body: faq.question,
            createdAt: new Date().toISOString(),
            animate: false
        };
        // Keep full history — append, do not replace
        setMessages((prev)=>[
                ...prev,
                optimistic
            ]);
        setTyping(true);
        const started = Date.now();
        try {
            const res = await askFaq({
                faqId: faq.id
            }).unwrap();
            const wait = Math.max(0, TYPING_MS - (Date.now() - started));
            await new Promise((r)=>window.setTimeout(r, wait));
            setTyping(false);
            const newBot = res.messages.some((m)=>m.role === "bot" || m.role === "agent");
            setMessages((prev)=>{
                const withoutTemp = prev.filter((m)=>m.id !== tempId);
                const ids = new Set(withoutTemp.map((m)=>m.id));
                const next = [
                    ...withoutTemp
                ];
                for (const m of res.messages){
                    if (ids.has(m.id)) continue;
                    next.push({
                        ...m,
                        animate: m.role === "bot" || m.role === "agent"
                    });
                }
                return next;
            });
            // No bot typing → still wait 1.5s before more asks
            if (!newBot) revealAsksAfterDelay();
        } catch (e) {
            setTyping(false);
            setMessages((prev)=>prev.filter((m)=>m.id !== tempId));
            setHoldingAsks(false);
            setFaqWave((n)=>n + 1);
        }
    }
    var _faqsData_items;
    const faqs = (_faqsData_items = faqsData === null || faqsData === void 0 ? void 0 : faqsData.items) !== null && _faqsData_items !== void 0 ? _faqsData_items : [];
    const busy = typing || isLoading || answering || holdingAsks;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-50 flex flex-col items-end gap-3",
        children: [
            showPanel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sd-faq-panel pointer-events-auto flex h-[min(520px,72dvh)] w-[min(360px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[22px] border border-[#e7cf8f] bg-[#fffdf6] shadow-[0_18px_50px_rgba(43,29,8,0.35)] ".concat(phase === "open" || phase === "opening" ? phase === "open" ? "sd-faq-panel--open" : "sd-faq-panel--opening" : "sd-faq-panel--closing"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2 border-b border-[#f0e2bc] bg-white px-3.5 py-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex min-w-0 items-center gap-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_8px_rgba(138,100,16,0.18)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/brand/sd-logo-gold.png",
                                                alt: "Shwe Dunn",
                                                width: 36,
                                                height: 36,
                                                className: "h-full w-full object-contain p-[3px]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 352,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1f9d55]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 359,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 351,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[0.78rem] font-extrabold tracking-[0.12em] text-[#8a6410]",
                                                children: "SUPPORT"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 362,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[0.65rem] text-[#9a8a68]",
                                                children: "Shwe Dunn Help"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 365,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 361,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 350,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex shrink-0 items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: onClearChat,
                                        disabled: clearing || busy || messages.length === 0,
                                        className: "rounded-full border border-[#d9b64f] bg-white px-2.5 py-1 text-[0.7rem] font-semibold text-[#8a6410] transition hover:border-[#c49a2a] hover:bg-[#fdf3d7] disabled:opacity-40",
                                        children: clearing ? "…" : "CLEAR"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 369,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: closePanel,
                                        className: "rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-3 py-1 text-[0.7rem] font-extrabold text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)] transition hover:brightness-105",
                                        children: "CLOSE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 377,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                        lineNumber: 349,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sd-faq-scroll min-h-0 flex-1 space-y-3 px-3 py-3",
                        children: [
                            messages.map((m)=>{
                                const isUser = m.role === "user";
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "sd-faq-msg-in flex min-w-0 items-start gap-2 ".concat(isUser ? "justify-end" : "justify-start"),
                                    children: [
                                        !isUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BotBubbleIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                            lineNumber: 397,
                                            columnNumber: 30
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "sd-faq-bubble max-w-[min(82%,14.5rem)] rounded-2xl px-3 py-2 text-[0.82rem] leading-snug ".concat(isUser ? "bg-[#f2dfae] text-[#2b1d08]" : "border border-[#e7cf8f] bg-white text-[#2b1d08] shadow-[0_2px_8px_rgba(138,100,16,0.08)]"),
                                            children: isUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "sd-faq-bubble block",
                                                children: m.body
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 406,
                                                columnNumber: 23
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypewriterBody, {
                                                text: m.body,
                                                animate: m.animate,
                                                onDone: ()=>{
                                                    var _bottomRef_current;
                                                    setMessages((prev)=>prev.map((x)=>x.id === m.id ? {
                                                                ...x,
                                                                animate: false
                                                            } : x));
                                                    // Wait 1.5s after full answer, then show more asks
                                                    revealAsksAfterDelay();
                                                    (_bottomRef_current = bottomRef.current) === null || _bottomRef_current === void 0 ? void 0 : _bottomRef_current.scrollIntoView({
                                                        behavior: "smooth"
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 408,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                            lineNumber: 398,
                                            columnNumber: 19
                                        }, this),
                                        isUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UserBubbleIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                            lineNumber: 426,
                                            columnNumber: 29
                                        }, this) : null
                                    ]
                                }, m.id, true, {
                                    fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                    lineNumber: 391,
                                    columnNumber: 17
                                }, this);
                            }),
                            typing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TypingDots, {}, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 431,
                                columnNumber: 23
                            }, this) : null,
                            showAsks ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sd-faq-msg-in space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex min-w-0 items-start gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BotBubbleIcon, {}, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 437,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "sd-faq-bubble max-w-[min(90%,16rem)] rounded-2xl border border-[#e7cf8f] bg-white px-3 py-2 text-[0.8rem] leading-snug text-[#6f6046] shadow-[0_2px_8px_rgba(138,100,16,0.08)]",
                                                children: messages.length === 0 ? "Pick a question to get an answer." : "Ask another question?"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 438,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 436,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "ml-9 flex flex-col gap-1.5",
                                        children: faqs.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[0.75rem] text-[#9a8a68]",
                                            children: "No FAQs yet."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                            lineNumber: 446,
                                            columnNumber: 21
                                        }, this) : faqs.map((faq, i)=>{
                                            const asked = askedFaqIds.has(faq.id);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                disabled: busy,
                                                onClick: ()=>onPick(faq),
                                                style: {
                                                    animationDelay: faqsReady ? "".concat(i * 55, "ms") : "0ms"
                                                },
                                                className: "sd-faq-chip flex min-w-0 items-start gap-2 rounded-lg border px-3 py-2 text-left text-[0.78rem] transition disabled:opacity-50 ".concat(asked ? "border-[#1f9d55]/40 bg-[#eefaf2] text-[#6f6046] hover:border-[#1f9d55]/70" : "border-[#e7cf8f] bg-white text-[#2b1d08] hover:border-[#c49a2a]", " ").concat(faqsReady ? "sd-faq-chip--in" : "opacity-0"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.65rem] ".concat(asked ? "border-[#1f9d55]/60 bg-[#1f9d55]/10 text-[#1f9d55]" : "border-[#d9b64f] text-[#a67c1a]"),
                                                        "aria-hidden": true,
                                                        children: asked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CheckIcon, {}, void 0, false, {
                                                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                            lineNumber: 473,
                                                            columnNumber: 38
                                                        }, this) : "?"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                        lineNumber: 465,
                                                        columnNumber: 27
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "sd-faq-bubble min-w-0 flex-1",
                                                        children: faq.question
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                        lineNumber: 475,
                                                        columnNumber: 27
                                                    }, this)
                                                ]
                                            }, faq.id, true, {
                                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                                lineNumber: 451,
                                                columnNumber: 25
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                        lineNumber: 444,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, "faq-wave-".concat(faqWave), true, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 435,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: bottomRef
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 486,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                        lineNumber: 387,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                lineNumber: 340,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: togglePanel,
                className: "sd-faq-launcher group flex items-center gap-2.5 rounded-full border border-[#e7cf8f] bg-white py-2 pl-2 pr-4 text-left shadow-[0_10px_30px_rgba(43,29,8,0.28)] transition-all duration-700 ease-out hover:border-[#c49a2a] hover:shadow-[0_12px_34px_rgba(138,100,16,0.30)] ".// Hidden at the top of the page; drifts in slowly after scrolling
                concat(isOpen ? "sd-faq-launcher--open" : "", " ").concat(scrolledDown || isOpen ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-90 opacity-0"),
                "aria-label": isOpen ? "Close support chat" : "Open support chat",
                "aria-expanded": isOpen,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#e7cf8f] bg-white shadow-[0_2px_10px_rgba(138,100,16,0.22)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: "/brand/sd-logo-gold.png",
                                alt: "",
                                width: 44,
                                height: 44,
                                className: "h-full w-full object-contain p-1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 506,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#1f9d55]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 513,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                        lineNumber: 505,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-[0.72rem] font-extrabold tracking-[0.14em] text-[#8a6410]",
                                children: "SUPPORT"
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 516,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-[0.62rem] text-[#9a8a68]",
                                children: isOpen ? "Tap to close" : "Ask a question"
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 519,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                        lineNumber: 515,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#f7ead0] text-[#a67c1a] transition-transform duration-500 ".concat(isOpen ? "rotate-45" : ""),
                        "aria-hidden": true,
                        children: isOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-lg leading-none",
                            children: "×"
                        }, void 0, false, {
                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                            lineNumber: 530,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M4 6.5h16v9.5H9l-4 3v-3H4V6.5Z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                                lineNumber: 540,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                            lineNumber: 532,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                        lineNumber: 523,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
                lineNumber: 491,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/chat/FaqChatWidget.tsx",
        lineNumber: 338,
        columnNumber: 5
    }, this);
}
_s1(FaqChatWidget, "w0zluEdkU10I4YDaS+wTVqIWIBs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetFaqsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetChatThreadQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAskFaqMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$chatApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClearChatMutation"]
    ];
});
_c5 = FaqChatWidget;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "UserBubbleIcon");
__turbopack_context__.k.register(_c1, "BotBubbleIcon");
__turbopack_context__.k.register(_c2, "CheckIcon");
__turbopack_context__.k.register(_c3, "TypingDots");
__turbopack_context__.k.register(_c4, "TypewriterBody");
__turbopack_context__.k.register(_c5, "FaqChatWidget");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useInfiniteSentinel.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useInfiniteSentinel",
    ()=>useInfiniteSentinel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useInfiniteSentinel(onLoadMore, enabled) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInfiniteSentinel.useEffect": ()=>{
            const el = ref.current;
            if (!el || !enabled) return;
            const io = new IntersectionObserver({
                "useInfiniteSentinel.useEffect": (entries)=>{
                    if (entries.some({
                        "useInfiniteSentinel.useEffect": (e)=>e.isIntersecting
                    }["useInfiniteSentinel.useEffect"])) onLoadMore();
                }
            }["useInfiniteSentinel.useEffect"], {
                root: null,
                rootMargin: "160px",
                threshold: 0
            });
            io.observe(el);
            return ({
                "useInfiniteSentinel.useEffect": ()=>io.disconnect()
            })["useInfiniteSentinel.useEffect"];
        }
    }["useInfiniteSentinel.useEffect"], [
        enabled,
        onLoadMore
    ]);
    return ref;
}
_s(useInfiniteSentinel, "8uVE59eA/r6b92xF80p7sH8rXLk=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/gamesApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FALLBACK_GAMES",
    ()=>FALLBACK_GAMES,
    "gamesApi",
    ()=>gamesApi,
    "normalizeGamesPayload",
    ()=>normalizeGamesPayload,
    "useGetGamesQuery",
    ()=>useGetGamesQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const CMS_ASSET_BASE = "https://www.cmsbetconstruct.com";
function asRecord(v) {
    return v && typeof v === "object" ? v : null;
}
function pickString(obj, keys) {
    for (const k of keys){
        const v = obj[k];
        if (typeof v === "string" && v.trim()) return v.trim();
        if (typeof v === "number") return String(v);
    }
    return "";
}
function absoluteUrl(path) {
    if (!path || typeof path !== "string") return null;
    const p = path.trim();
    if (!p) return null;
    if (p.startsWith("http://") || p.startsWith("https://")) return p;
    if (p.startsWith("//")) return "https:".concat(p);
    if (p.startsWith("/")) return "".concat(CMS_ASSET_BASE).concat(p);
    return "".concat(CMS_ASSET_BASE, "/").concat(p);
}
function pickImage(row) {
    const direct = pickString(row, [
        "icon_2",
        "icon_3",
        "icon_url",
        "image",
        "image_url",
        "thumbnail",
        "background"
    ]);
    if (direct) return absoluteUrl(direct);
    const icon = asRecord(row.icon);
    if (icon) {
        const nested = pickString(icon, [
            "icon_2",
            "icon_3",
            "background"
        ]);
        if (nested) return absoluteUrl(nested);
    }
    const webp = asRecord(row.webp_icon);
    if (webp) {
        const nested = pickString(webp, [
            "icon_2",
            "icon_3",
            "background"
        ]);
        if (nested) return absoluteUrl(nested);
    }
    return null;
}
function catTitles(row) {
    const cats = row.cats;
    if (!Array.isArray(cats)) return "";
    return cats.map((c)=>{
        const r = asRecord(c);
        return r ? pickString(r, [
            "title",
            "name"
        ]) : "";
    }).filter(Boolean).join(" ");
}
function detectCategory(row) {
    var _asRecord;
    const blob = [
        catTitles(row),
        pickString(row, [
            "category",
            "categories",
            "type",
            "game_category"
        ]),
        pickString(row, [
            "name",
            "game_name",
            "title"
        ]),
        pickString((_asRecord = asRecord(row.extra_category)) !== null && _asRecord !== void 0 ? _asRecord : {}, [
            "title",
            "name"
        ])
    ].join(" ").toLowerCase();
    if (blob.includes("live") || blob.includes("roulette") || blob.includes("baccarat") || blob.includes("blackjack")) {
        return "live";
    }
    if (blob.includes("jackpot")) return "jackpot";
    if (blob.includes("popular") || blob.includes("hot")) return "popular";
    return "slots";
}
function detectNew(row, index) {
    const titles = catTitles(row).toLowerCase();
    if (titles.includes("new")) return true;
    if (row.badge) return true;
    return index < 6;
}
function normalizeGamesPayload(payload) {
    const root = asRecord(payload);
    var _asRecord;
    const data = (_asRecord = asRecord(root === null || root === void 0 ? void 0 : root.data)) !== null && _asRecord !== void 0 ? _asRecord : root;
    var _data_games, _ref, _ref1, _ref2;
    const listCandidate = (_ref2 = (_ref1 = (_ref = (_data_games = data === null || data === void 0 ? void 0 : data.games) !== null && _data_games !== void 0 ? _data_games : data === null || data === void 0 ? void 0 : data.Items) !== null && _ref !== void 0 ? _ref : data === null || data === void 0 ? void 0 : data.items) !== null && _ref1 !== void 0 ? _ref1 : data === null || data === void 0 ? void 0 : data.list) !== null && _ref2 !== void 0 ? _ref2 : Array.isArray(data) ? data : null;
    if (!Array.isArray(listCandidate)) return [];
    return listCandidate.map((item, index)=>{
        const row = asRecord(item);
        if (!row) return null;
        const cmsId = pickString(row, [
            "id"
        ]) || "cms-".concat(index);
        // Prefer external game id for RGS launch; fallback to CMS id
        const launchId = pickString(row, [
            "extearnal_game_id",
            "external_game_id",
            "game_id",
            "id"
        ]) || cmsId;
        const title = pickString(row, [
            "name",
            "game_name",
            "title",
            "gameName"
        ]) || "Game ".concat(index + 1);
        const subtitle = pickString(row, [
            "provider_title",
            "provider",
            "show_as_provider"
        ]) || "Casino";
        const types = asRecord(row.types);
        var _types_funMode;
        const funMode = Number((_types_funMode = types === null || types === void 0 ? void 0 : types.funMode) !== null && _types_funMode !== void 0 ? _types_funMode : 1) === 1;
        var _types_realMode;
        const realMode = Number((_types_realMode = types === null || types === void 0 ? void 0 : types.realMode) !== null && _types_realMode !== void 0 ? _types_realMode : 1) === 1;
        const category = detectCategory(row);
        const isLive = category === "live";
        return {
            id: launchId,
            cmsId,
            title,
            subtitle,
            imageUrl: pickImage(row),
            category,
            isNew: detectNew(row, index),
            isLive,
            funMode,
            realMode
        };
    }).filter(Boolean);
}
const FALLBACK_GAMES = [
    {
        id: "f1",
        cmsId: "f1",
        title: "Sweet Fortune",
        subtitle: "Dragon Gold",
        imageUrl: null,
        category: "slots",
        isNew: true,
        isLive: false,
        funMode: false,
        realMode: false
    }
];
const gamesApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getGames: build.query({
                query: (param)=>{
                    let { limit = 30, offset = 0, search, category } = param;
                    const safeLimit = Math.min(Math.max(limit, 1), 30);
                    const params = {
                        limit: String(safeLimit),
                        offset: String(offset)
                    };
                    if (search) params.search = search;
                    if (category && category !== "slots") {
                        params.category = category;
                    }
                    return {
                        url: "/games",
                        params
                    };
                },
                transformResponse: (response, _meta, arg)=>{
                    var _arg_limit;
                    const limit = Math.min(Math.max((_arg_limit = arg === null || arg === void 0 ? void 0 : arg.limit) !== null && _arg_limit !== void 0 ? _arg_limit : 30, 1), 30);
                    var _arg_offset;
                    const offset = (_arg_offset = arg === null || arg === void 0 ? void 0 : arg.offset) !== null && _arg_offset !== void 0 ? _arg_offset : 0;
                    const games = normalizeGamesPayload(response);
                    if (games.length === 0 && offset === 0) {
                        return {
                            games: FALLBACK_GAMES,
                            fromFallback: true,
                            cached: response.cached,
                            offset,
                            limit,
                            hasMore: false
                        };
                    }
                    return {
                        games,
                        fromFallback: false,
                        cached: response.cached,
                        offset,
                        limit,
                        hasMore: games.length >= limit
                    };
                },
                serializeQueryArgs: (param)=>{
                    let { endpointName, queryArgs } = param;
                    var _queryArgs_search;
                    var _queryArgs_search_trim;
                    const search = (_queryArgs_search_trim = queryArgs === null || queryArgs === void 0 ? void 0 : (_queryArgs_search = queryArgs.search) === null || _queryArgs_search === void 0 ? void 0 : _queryArgs_search.trim()) !== null && _queryArgs_search_trim !== void 0 ? _queryArgs_search_trim : "";
                    var _queryArgs_category;
                    const category = (_queryArgs_category = queryArgs === null || queryArgs === void 0 ? void 0 : queryArgs.category) !== null && _queryArgs_category !== void 0 ? _queryArgs_category : "slots";
                    return "".concat(endpointName, "|").concat(category, "|").concat(search);
                },
                merge: (current, incoming)=>{
                    if (incoming.offset === 0) return incoming;
                    const seen = new Set(current.games.map((g)=>g.id));
                    return {
                        ...incoming,
                        games: [
                            ...current.games,
                            ...incoming.games.filter((g)=>!seen.has(g.id))
                        ],
                        fromFallback: current.fromFallback || incoming.fromFallback
                    };
                },
                forceRefetch: (param)=>{
                    let { currentArg, previousArg } = param;
                    return (currentArg === null || currentArg === void 0 ? void 0 : currentArg.offset) !== (previousArg === null || previousArg === void 0 ? void 0 : previousArg.offset) || (currentArg === null || currentArg === void 0 ? void 0 : currentArg.search) !== (previousArg === null || previousArg === void 0 ? void 0 : previousArg.search) || (currentArg === null || currentArg === void 0 ? void 0 : currentArg.category) !== (previousArg === null || previousArg === void 0 ? void 0 : previousArg.category);
                },
                providesTags: [
                    "Games"
                ],
                keepUnusedDataFor: 180
            })
        })
});
const { useGetGamesQuery } = gamesApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "paymentsApi",
    ()=>paymentsApi,
    "useCancelPaymentMutation",
    ()=>useCancelPaymentMutation,
    "useCreateDepositMutation",
    ()=>useCreateDepositMutation,
    "useCreateWithdrawMutation",
    ()=>useCreateWithdrawMutation,
    "useGetMyPaymentsQuery",
    ()=>useGetMyPaymentsQuery,
    "useGetPaymentMethodsQuery",
    ()=>useGetPaymentMethodsQuery,
    "useGetRateQuery",
    ()=>useGetRateQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const paymentsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getRate: build.query({
                query: ()=>"/payments/rate",
                keepUnusedDataFor: 300
            }),
            getPaymentMethods: build.query({
                query: (params)=>({
                        url: "/payments/methods",
                        params: {
                            type: params === null || params === void 0 ? void 0 : params.type
                        }
                    }),
                providesTags: [
                    "Wallet"
                ],
                keepUnusedDataFor: 120
            }),
            getMyPayments: build.query({
                query: (params)=>{
                    var _params_page, _params_limit;
                    return {
                        url: "/payments/me",
                        params: {
                            page: (_params_page = params === null || params === void 0 ? void 0 : params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 20
                        }
                    };
                },
                providesTags: [
                    "Wallet"
                ],
                keepUnusedDataFor: 60
            }),
            createDeposit: build.mutation({
                query: (body)=>({
                        url: "/payments/deposit",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Wallet",
                    "Me"
                ]
            }),
            createWithdraw: build.mutation({
                query: (body)=>({
                        url: "/payments/withdraw",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Wallet",
                    "Me"
                ]
            }),
            cancelPayment: build.mutation({
                query: (param)=>{
                    let { id } = param;
                    return {
                        url: "/payments/me/".concat(id, "/cancel"),
                        method: "POST"
                    };
                },
                invalidatesTags: [
                    "Wallet",
                    "Me"
                ]
            })
        })
});
const { useGetRateQuery, useGetPaymentMethodsQuery, useGetMyPaymentsQuery, useCreateDepositMutation, useCreateWithdrawMutation, useCancelPaymentMutation } = paymentsApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/games/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GamesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$AuthGuard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/AuthGuard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/LobbyHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/LobbyShell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$CategorySearchBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/CategorySearchBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$GameGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/GameGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$AdsBanner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/AdsBanner.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$DailyLoginClaimModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/DailyLoginClaimModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chat$2f$FaqChatWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/chat/FaqChatWidget.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useInfiniteSentinel.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/authApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$gamesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/gamesApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)");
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
;
;
;
;
;
;
;
const PAGE_SIZE = 30;
function GamesPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$AuthGuard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthGuard"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LobbyPage, {}, void 0, false, {
            fileName: "[project]/src/app/games/page.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/games/page.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = GamesPage;
function LobbyPage() {
    var _me_balance;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("slots");
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [offset, setOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const { data: me } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"])();
    const { data: rateData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetRateQuery"])();
    const { data: gamesData, isLoading, isFetching } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$gamesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetGamesQuery"])({
        limit: PAGE_SIZE,
        offset,
        search: search.trim() || undefined,
        category: category === "slots" ? undefined : category
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LobbyPage.useEffect": ()=>{
            setOffset(0);
        }
    }["LobbyPage.useEffect"], [
        category,
        search
    ]);
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LobbyPage.useMemo[filtered]": ()=>{
            var _gamesData_games;
            const list = (_gamesData_games = gamesData === null || gamesData === void 0 ? void 0 : gamesData.games) !== null && _gamesData_games !== void 0 ? _gamesData_games : [];
            const q = search.trim().toLowerCase();
            return list.filter({
                "LobbyPage.useMemo[filtered]": (g)=>{
                    const matchSearch = !q || g.title.toLowerCase().includes(q) || g.subtitle.toLowerCase().includes(q);
                    if (gamesData === null || gamesData === void 0 ? void 0 : gamesData.fromFallback) {
                        return g.category === category && matchSearch;
                    }
                    if (category === "slots") return matchSearch;
                    return g.category === category && matchSearch;
                }
            }["LobbyPage.useMemo[filtered]"]);
        }
    }["LobbyPage.useMemo[filtered]"], [
        gamesData,
        category,
        search
    ]);
    const hasMore = Boolean(gamesData === null || gamesData === void 0 ? void 0 : gamesData.hasMore) && !(gamesData === null || gamesData === void 0 ? void 0 : gamesData.fromFallback);
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LobbyPage.useCallback[loadMore]": ()=>{
            if (isFetching || !hasMore) return;
            setOffset({
                "LobbyPage.useCallback[loadMore]": (prev)=>prev + PAGE_SIZE
            }["LobbyPage.useCallback[loadMore]"]);
        }
    }["LobbyPage.useCallback[loadMore]"], [
        hasMore,
        isFetching
    ]);
    const sentinelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInfiniteSentinel"])(loadMore, hasMore && !isLoading && !isFetching);
    function onPlay(game) {
        if (gamesData === null || gamesData === void 0 ? void 0 : gamesData.fromFallback) return;
        const mode = "real";
        const params = new URLSearchParams({
            gameId: game.id,
            title: game.title,
            mode
        });
        router.push("/play?".concat(params.toString()));
    }
    var _me_balance_realBalance, _rateData_mmkPerUsd;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LobbyShell"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LobbyHeader"], {
                active: "games",
                tone: "dark",
                balanceUsd: (_me_balance_realBalance = me === null || me === void 0 ? void 0 : (_me_balance = me.balance) === null || _me_balance === void 0 ? void 0 : _me_balance.realBalance) !== null && _me_balance_realBalance !== void 0 ? _me_balance_realBalance : "0",
                mmkPerUsd: (_rateData_mmkPerUsd = rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) !== null && _rateData_mmkPerUsd !== void 0 ? _rateData_mmkPerUsd : "4500"
            }, void 0, false, {
                fileName: "[project]/src/app/games/page.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "w-full px-3 pb-5 pt-4 sm:px-4 lg:px-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$AdsBanner$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdsBanner"], {}, void 0, false, {
                        fileName: "[project]/src/app/games/page.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$CategorySearchBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CategorySearchBar"], {
                        category: category,
                        search: search,
                        onCategoryChange: setCategory,
                        onSearchChange: setSearch
                    }, void 0, false, {
                        fileName: "[project]/src/app/games/page.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    (gamesData === null || gamesData === void 0 ? void 0 : gamesData.fromFallback) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 rounded-lg border border-[#d4af37]/40 bg-[#1a160c]/90 px-4 py-3 text-[0.85rem] text-[#e8c547] shadow-sm",
                        children: "Provider CMS returned 0 games for this partner. Showing preview lobby cards until games are enabled. Play launch is disabled."
                    }, void 0, false, {
                        fileName: "[project]/src/app/games/page.tsx",
                        lineNumber: 110,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$GameGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GameGrid"], {
                            games: filtered,
                            loading: isLoading && filtered.length === 0,
                            refreshing: isFetching && offset === 0 && filtered.length > 0,
                            onPlay: (gamesData === null || gamesData === void 0 ? void 0 : gamesData.fromFallback) ? undefined : onPlay
                        }, void 0, false, {
                            fileName: "[project]/src/app/games/page.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/games/page.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: sentinelRef,
                        className: "py-4 text-center text-[0.75rem] text-[#7a6f58]",
                        children: isFetching && offset > 0 ? "Loading more games…" : hasMore ? "Scroll for more" : filtered.length > 0 ? "End of list" : null
                    }, void 0, false, {
                        fileName: "[project]/src/app/games/page.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/games/page.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chat$2f$FaqChatWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaqChatWidget"], {}, void 0, false, {
                fileName: "[project]/src/app/games/page.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$DailyLoginClaimModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DailyLoginClaimModal"], {}, void 0, false, {
                fileName: "[project]/src/app/games/page.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/games/page.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_s(LobbyPage, "UKBNjTVPnBLRiqEaELma4PCPqL8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetRateQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$gamesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetGamesQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInfiniteSentinel"]
    ];
});
_c1 = LobbyPage;
var _c, _c1;
__turbopack_context__.k.register(_c, "GamesPage");
__turbopack_context__.k.register(_c1, "LobbyPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_91935aca._.js.map