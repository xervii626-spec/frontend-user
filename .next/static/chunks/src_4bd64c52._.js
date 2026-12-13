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
        className: "animate-pulse rounded-md bg-[#f2e6c8] ".concat(className)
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
        className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fdf8ec]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/brand/login-bg-white-gold.jpg",
                alt: "",
                "aria-hidden": true,
                className: "absolute inset-0 h-full w-full object-cover"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 18,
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
                        className: "h-[92px] w-[92px] animate-pulse object-contain drop-shadow-[0_6px_18px_rgba(138,100,16,0.30)]",
                        priority: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.22em] text-[#2b1d08]",
                        children: "SHWE DUNN"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 h-8 w-8 animate-spin rounded-full border-[3px] border-[#e7cf8f] border-t-[#c49a2a]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-[0.85rem] font-medium tracking-wide text-[#6f6046]",
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 w-52 space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3 w-full"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mx-auto h-3 w-3/4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mx-auto h-3 w-1/2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 24,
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
        className: "w-full rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-4 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:px-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "h-5 w-2/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "mt-2 h-3.5 w-3/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 55,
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
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mt-1.5 h-4 w-20"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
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
                        className: "min-w-[160px] flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                            className: "h-2.5 w-full rounded-full"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Skeleton.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-10 w-28 rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 53,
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
                                lineNumber: 84,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3 w-3/5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-4 w-24 shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-6 w-16 shrink-0 rounded-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this)
                ]
            }, i, true, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 77,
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
    "announce.loading": "Loading announcements…",
    "announce.caughtUp": "You are all caught up",
    "announce.new": "{count} new",
    "announce.andNotifs": "· announcements & notifications",
    "announce.empty": "NO ANNOUNCEMENTS YET",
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
    "announce.loading": "ကြေညာချက်များ တင်နေသည်…",
    "announce.caughtUp": "အားလုံး ဖတ်ပြီးပါပြီ",
    "announce.new": "အသစ် {count} ခု",
    "announce.andNotifs": "· ကြေညာချက်နှင့် အသိပေးချက်များ",
    "announce.empty": "ကြေညာချက် မရှိသေးပါ",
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
    let { active = "games", balanceUsd = "0", mmkPerUsd = "4500" } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const [hidden, setHidden] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const mmk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMmk"])(balanceUsd, mmkPerUsd);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "w-full border-b border-[#e7cf8f] bg-white/90 shadow-[0_2px_18px_rgba(138,100,16,0.07)] backdrop-blur",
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
                                lineNumber: 86,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "hidden font-[family-name:var(--font-cinzel)] text-[1.2rem] font-semibold tracking-[0.1em] text-[#2b1d08] 2xl:block 2xl:text-[1.55rem]",
                                children: "SHWE DUNN"
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Main",
                        className: "hidden min-w-0 flex-1 items-center justify-center md:flex",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex max-w-full flex-nowrap items-center justify-center gap-0.5 overflow-x-auto rounded-full border border-[#f0e2bc] bg-[#fffaf0]/80 p-1 [scrollbar-width:none] lg:gap-1 lg:p-1.5 [&::-webkit-scrollbar]:hidden",
                            children: NAV.map((item)=>{
                                const isActive = item.key === active;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    className: "shrink-0 whitespace-nowrap rounded-full px-2 py-1.5 text-[0.78rem] font-semibold leading-tight tracking-normal transition lg:px-2.5 lg:py-1.5 lg:text-[0.88rem] xl:px-3 xl:text-[0.92rem] ".concat(isActive ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_12px_rgba(196,154,42,0.35)]" : "text-[#6f6046] hover:bg-[#f7ead0] hover:text-[#8a6410]"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "xl:hidden",
                                            children: t(item.shortKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 116,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "hidden xl:inline",
                                            children: t(item.labelKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 117,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, item.key, true, {
                                    fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                    lineNumber: 107,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$locale$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LanguageSwitcher"], {
                                tone: "light"
                            }, void 0, false, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1 rounded-full border border-[#b8922a]/40 bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-2 py-1.5 shadow-[0_4px_14px_rgba(196,154,42,0.28)] sm:gap-1.5 sm:px-3 sm:py-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.78rem] font-extrabold tabular-nums tracking-wide text-[#1a1205] sm:text-[0.88rem]",
                                        children: hidden ? "••••" : "".concat(mmk, " MMK")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 127,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": hidden ? t("lobby.showBalance") : t("lobby.hideBalance"),
                                        onClick: ()=>setHidden((v)=>!v),
                                        className: "text-[#1a1205]/80 hover:text-[#1a1205]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EyeIcon, {
                                            open: !hidden
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/profile",
                                "aria-current": active === "profile" ? "page" : undefined,
                                className: "inline-flex items-center gap-1 rounded-full border px-2 py-1.5 text-[0.7rem] font-semibold tracking-normal transition sm:px-2.5 sm:py-2 sm:text-[0.75rem] ".concat(active === "profile" ? "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08]" : "border-[#d9b64f] bg-white text-[#8a6410] hover:border-[#c49a2a] hover:bg-[#fdf3d7]"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProfileIcon, {}, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden lg:inline",
                                        children: t("lobby.nav.profile")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                        lineNumber: 152,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 124,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Mobile",
                className: "flex gap-1.5 overflow-x-auto border-t border-[#f0e2bc] px-3 py-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden",
                children: NAV.map((item)=>{
                    const isActive = item.key === active;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: item.href,
                        className: "shrink-0 rounded-full px-3 py-1.5 font-[family-name:var(--font-cinzel)] text-[0.86rem] font-semibold tracking-[0.04em] transition ".concat(isActive ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]" : "border border-[#f0e2bc] bg-white/70 text-[#6f6046]"),
                        children: t(item.shortKey)
                    }, item.key, false, {
                        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                        lineNumber: 164,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 80,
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
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 19.5c1.6-3.2 4.1-4.8 7-4.8s5.4 1.6 7 4.8"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 184,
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
                    lineNumber: 211,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                    lineNumber: 212,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
            lineNumber: 202,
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
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m4 4 16 16"
            }, void 0, false, {
                fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/lobby/LobbyHeader.tsx",
        lineNumber: 217,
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
"[project]/src/components/deposit/WalletSidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WalletSidebar",
    ()=>WalletSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money-format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const ITEMS = [
    {
        key: "deposit",
        labelKey: "deposit.side.deposit"
    },
    {
        key: "withdraw",
        labelKey: "deposit.side.withdraw"
    },
    {
        key: "history",
        labelKey: "deposit.side.history"
    },
    {
        key: "transactions",
        labelKey: "deposit.side.transactions",
        href: "/wallet"
    }
];
function WalletSidebar(param) {
    let { active, balanceUsd, mmkPerUsd, bonusUsd = "0", onSelect } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const mmk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMmk"])(balanceUsd, mmkPerUsd);
    const bonusMmk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMmk"])(bonusUsd, mmkPerUsd);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "flex w-full flex-col rounded-2xl border border-[#e7cf8f] bg-white/95 shadow-[0_8px_26px_rgba(138,100,16,0.10)] lg:w-[260px] lg:shrink-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-[#f0e2bc] px-4 py-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.7rem] font-bold tracking-[0.16em] text-[#a67c1a]",
                        children: t("deposit.side.userWallet")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 rounded-xl border border-[#e7cf8f] bg-[#fffaf0] px-3.5 py-3.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.65rem] font-semibold tracking-[0.14em] text-[#9a8a68]",
                                children: t("deposit.side.cash")
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1.5 text-[1.45rem] font-bold leading-none text-[#a67c1a]",
                                children: [
                                    mmk,
                                    " MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 rounded-xl border border-[#f0e2bc] bg-white px-3.5 py-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.65rem] font-semibold tracking-[0.14em] text-[#9a8a68]",
                                children: t("deposit.side.bonus")
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-[1.1rem] font-bold leading-none text-[#2b1d08]",
                                children: [
                                    bonusMmk,
                                    " MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1.5 text-[0.68rem] leading-snug text-[#9a8a68]",
                                children: t("deposit.side.bonusHint")
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "flex flex-col gap-1.5 p-3",
                children: ITEMS.map((item)=>{
                    const isActive = item.key === active;
                    const className = "inline-flex items-center gap-3 rounded-xl border px-3.5 py-3 text-[0.95rem] font-semibold transition ".concat(isActive ? "border-[#c49a2a] bg-[#f7ead0] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.20)]" : "border-transparent text-[#4a3f2a] hover:border-[#e7cf8f] hover:bg-[#fffaf0] hover:text-[#8a6410]");
                    if (item.href) {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: item.href,
                            className: className,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SideIcon, {
                                    name: item.key,
                                    active: isActive
                                }, void 0, false, {
                                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                    lineNumber: 80,
                                    columnNumber: 17
                                }, this),
                                t(item.labelKey)
                            ]
                        }, item.key, true, {
                            fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                            lineNumber: 79,
                            columnNumber: 15
                        }, this);
                    }
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>onSelect === null || onSelect === void 0 ? void 0 : onSelect(item.key),
                        className: className,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SideIcon, {
                                name: item.key,
                                active: isActive
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                                lineNumber: 93,
                                columnNumber: 15
                            }, this),
                            t(item.labelKey)
                        ]
                    }, item.key, true, {
                        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                        lineNumber: 87,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-auto border-t border-[#f0e2bc] px-4 py-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "flex items-start gap-2 text-[0.72rem] leading-relaxed text-[#9a8a68]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {}, void 0, false, {
                            fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this),
                        t("deposit.side.safe")
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_s(WalletSidebar, "uZyfTDL5l50aWwhHvO0Py2n2h8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c = WalletSidebar;
function SideIcon(param) {
    let { name, active } = param;
    const stroke = active ? "#8a6410" : "#c49a2a";
    const common = {
        width: 18,
        height: 18,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke,
        strokeWidth: 1.7
    };
    if (name === "deposit") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "6",
                    width: "18",
                    height: "13",
                    rx: "2"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 130,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 10v5M9.5 12.5 12 10l2.5 2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
            lineNumber: 129,
            columnNumber: 7
        }, this);
    }
    if (name === "withdraw") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "3",
                    y: "6",
                    width: "18",
                    height: "13",
                    rx: "2"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 15v-5M9.5 12.5 12 15l2.5-2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 139,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
            lineNumber: 137,
            columnNumber: 7
        }, this);
    }
    if (name === "history") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "8"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 8v4.5L15 15"
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                    lineNumber: 147,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
            lineNumber: 145,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...common,
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 7h16v12H4V7Z"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 7V5h8v2M8 12h8M8 15h5"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
_c1 = SideIcon;
function LockIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "#c49a2a",
        strokeWidth: "1.7",
        className: "mt-0.5 shrink-0",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "11",
                width: "14",
                height: "10",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 171,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 11V8a4 4 0 0 1 8 0v3"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/WalletSidebar.tsx",
        lineNumber: 161,
        columnNumber: 5
    }, this);
}
_c2 = LockIcon;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "WalletSidebar");
__turbopack_context__.k.register(_c1, "SideIcon");
__turbopack_context__.k.register(_c2, "LockIcon");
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
"[project]/src/components/deposit/MethodLogo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MethodLogo",
    ()=>MethodLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$media$2d$url$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/media-url.ts [app-client] (ecmascript)");
;
;
function MethodLogo(param) {
    let { logoUrl, name, size = 40 } = param;
    const src = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$media$2d$url$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveMediaUrl"])(logoUrl);
    if (src) {
        return(// eslint-disable-next-line @next/next/no-img-element
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: src,
            alt: name !== null && name !== void 0 ? name : "method logo",
            style: {
                width: size,
                height: size
            },
            className: "shrink-0 select-none rounded-[10px] border border-[#3a3220] bg-white object-contain shadow-sm"
        }, void 0, false, {
            fileName: "[project]/src/components/deposit/MethodLogo.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this));
    }
    const initials = (name !== null && name !== void 0 ? name : "?").trim().slice(0, 4).toUpperCase() || "?";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "aria-hidden": true,
        style: {
            width: size,
            height: size,
            backgroundColor: "#e9c766",
            color: "#2b1d08"
        },
        className: "inline-flex shrink-0 select-none items-center justify-center rounded-[10px] leading-none shadow-sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            style: {
                fontSize: Math.max(9, size * 0.3)
            },
            className: "font-extrabold tracking-wide",
            children: initials
        }, void 0, false, {
            fileName: "[project]/src/components/deposit/MethodLogo.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/deposit/MethodLogo.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = MethodLogo;
var _c;
__turbopack_context__.k.register(_c, "MethodLogo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/deposit/deposit-mock.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEPOSIT_MAX_MMK",
    ()=>DEPOSIT_MAX_MMK,
    "DEPOSIT_METHODS",
    ()=>DEPOSIT_METHODS,
    "DEPOSIT_MIN_MMK",
    ()=>DEPOSIT_MIN_MMK
]);
const DEPOSIT_METHODS = [
    {
        id: "kbz-wave",
        label: "KBZ Wave Bank",
        short: "KBZ"
    },
    {
        id: "kbzpay",
        label: "KBZPay",
        short: "Pay"
    },
    {
        id: "wavepay",
        label: "WavePay",
        short: "Wave"
    },
    {
        id: "cb-bank",
        label: "CB Bank",
        short: "CB"
    }
];
const DEPOSIT_MIN_MMK = 5_000;
const DEPOSIT_MAX_MMK = 5_000_000;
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
"[project]/src/lib/payment-format.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatPaymentDateTime",
    ()=>formatPaymentDateTime,
    "formatPaymentRequestId",
    ()=>formatPaymentRequestId,
    "formatStatusLabel",
    ()=>formatStatusLabel,
    "isPendingDeposit",
    ()=>isPendingDeposit,
    "isPendingPayment",
    ()=>isPendingPayment,
    "statusPillClass",
    ()=>statusPillClass
]);
function formatPaymentRequestId(id, type) {
    const prefix = type === "withdraw" ? "WRQ" : "DRQ";
    return "".concat(prefix, "-").concat(String(id).padStart(6, "0"));
}
function formatPaymentDateTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
}
function formatStatusLabel(status) {
    return status.toUpperCase();
}
function statusPillClass(status) {
    const s = status.toLowerCase();
    if (s === "pending") {
        return "border-[#d9b64f] bg-[#fdf3d7] text-[#8a6410]";
    }
    if (s === "approved") {
        return "border-[#1f9d55]/40 bg-[#eefaf2] text-[#157347]";
    }
    if (s === "rejected" || s === "cancelled") {
        return "border-[#e57373]/50 bg-[#fdf0ef] text-[#b42318]";
    }
    return "border-[#e7cf8f] bg-[#fffaf0] text-[#6f6046]";
}
function isPendingDeposit(p) {
    return p.type === "deposit" && p.status === "pending";
}
function isPendingPayment(p, type) {
    if (p.status !== "pending") return false;
    if (!type) return true;
    return p.type === type;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/amount-color.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Display-only MMK amount color (same bands as admin/agent payments). */ __turbopack_context__.s([
    "amountMmkColorClass",
    ()=>amountMmkColorClass
]);
function amountMmkColorClass(amount) {
    const n = Number(amount);
    if (!Number.isFinite(n) || n < 50_000) return "text-[#1f9d55]";
    if (n < 100_000) return "text-[#a67c1a]";
    if (n < 500_000) return "text-[#d97a16]";
    return "text-[#d93a2b]";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useAccumulatedPages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAccumulatedPages",
    ()=>useAccumulatedPages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useAccumulatedPages(options) {
    _s();
    const { pageItems, total = 0, page, setPage, filterKey, isFetching } = options;
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const filterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(filterKey);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAccumulatedPages.useEffect": ()=>{
            if (filterRef.current === filterKey) return;
            filterRef.current = filterKey;
            setRows([]);
            setPage(1);
        }
    }["useAccumulatedPages.useEffect"], [
        filterKey,
        setPage
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAccumulatedPages.useEffect": ()=>{
            if (!pageItems) return;
            setRows({
                "useAccumulatedPages.useEffect": (prev)=>{
                    if (page === 1) return pageItems;
                    const seen = new Set(prev.map({
                        "useAccumulatedPages.useEffect": (r)=>r.id
                    }["useAccumulatedPages.useEffect"]));
                    return [
                        ...prev,
                        ...pageItems.filter({
                            "useAccumulatedPages.useEffect": (r)=>!seen.has(r.id)
                        }["useAccumulatedPages.useEffect"])
                    ];
                }
            }["useAccumulatedPages.useEffect"]);
        }
    }["useAccumulatedPages.useEffect"], [
        pageItems,
        page
    ]);
    const hasMore = rows.length < total;
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAccumulatedPages.useCallback[loadMore]": ()=>{
            if (isFetching || !hasMore) return;
            setPage({
                "useAccumulatedPages.useCallback[loadMore]": (p)=>p + 1
            }["useAccumulatedPages.useCallback[loadMore]"]);
        }
    }["useAccumulatedPages.useCallback[loadMore]"], [
        hasMore,
        isFetching,
        setPage
    ]);
    return {
        rows,
        total,
        hasMore,
        loadMore,
        setRows
    };
}
_s(useAccumulatedPages, "TRTOhLac78q6OZhxE4XIKFBn5yg=");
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
"[project]/src/components/deposit/DepositWorkspace.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DepositWorkspace",
    ()=>DepositWorkspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$WalletSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/deposit/WalletSidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$MethodLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/deposit/MethodLogo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/deposit/deposit-mock.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/payment-format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/money-format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$amount$2d$color$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/amount-color.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAccumulatedPages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useAccumulatedPages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useInfiniteSentinel.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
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
function DepositWorkspace(param) {
    let { balanceUsd, mmkPerUsd, bonusUsd = "0", initialTab = "deposit" } = param;
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialTab);
    const [amount, setAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("5000");
    const [methodId, setMethodId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [transactionNo, setTransactionNo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [accountName, setAccountName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [phone, setPhone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [historyPage, setHistoryPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const historyLimit = 20;
    const [methodOpen, setMethodOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formSuccess, setFormSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepositWorkspace.useEffect": ()=>{
            if (!formSuccess) return;
            const timer = window.setTimeout({
                "DepositWorkspace.useEffect.timer": ()=>setFormSuccess(null)
            }["DepositWorkspace.useEffect.timer"], 3000);
            return ({
                "DepositWorkspace.useEffect": ()=>window.clearTimeout(timer)
            })["DepositWorkspace.useEffect"];
        }
    }["DepositWorkspace.useEffect"], [
        formSuccess
    ]);
    const methodType = tab === "withdraw" ? "withdraw" : "deposit";
    const { data: methodsData, isFetching: methodsLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetPaymentMethodsQuery"])({
        type: methodType
    }, {
        skip: tab === "history"
    });
    const { data: paymentsData, isLoading: paymentsLoading, isFetching: historyFetching } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMyPaymentsQuery"])({
        page: historyPage,
        limit: historyLimit
    }, {
        skip: tab !== "history"
    });
    const { data: pendingSourceData, isLoading: pendingLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMyPaymentsQuery"])({
        page: 1,
        limit: 100
    }, {
        skip: tab === "history"
    });
    const [createDeposit, { isLoading: depositing }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateDepositMutation"])();
    const [createWithdraw, { isLoading: withdrawing }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateWithdrawMutation"])();
    const [cancelPayment, { isLoading: cancelling }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCancelPaymentMutation"])();
    const submitting = depositing || withdrawing;
    const methods = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepositWorkspace.useMemo[methods]": ()=>{
            var _methodsData_items;
            return (_methodsData_items = methodsData === null || methodsData === void 0 ? void 0 : methodsData.items) !== null && _methodsData_items !== void 0 ? _methodsData_items : [];
        }
    }["DepositWorkspace.useMemo[methods]"], [
        methodsData === null || methodsData === void 0 ? void 0 : methodsData.items
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepositWorkspace.useEffect": ()=>{
            if (tab === "history") return;
            if (methods.length === 0) {
                setMethodId(null);
                return;
            }
            setMethodId({
                "DepositWorkspace.useEffect": (prev)=>prev != null && methods.some({
                        "DepositWorkspace.useEffect": (m)=>m.id === prev
                    }["DepositWorkspace.useEffect"]) ? prev : methods[0].id
            }["DepositWorkspace.useEffect"]);
        }
    }["DepositWorkspace.useEffect"], [
        methods,
        tab
    ]);
    const selectedMethod = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepositWorkspace.useMemo[selectedMethod]": ()=>{
            var _methods_find, _ref;
            return (_ref = (_methods_find = methods.find({
                "DepositWorkspace.useMemo[selectedMethod]": (m)=>m.id === methodId
            }["DepositWorkspace.useMemo[selectedMethod]"])) !== null && _methods_find !== void 0 ? _methods_find : methods[0]) !== null && _ref !== void 0 ? _ref : null;
        }
    }["DepositWorkspace.useMemo[selectedMethod]"], [
        methods,
        methodId
    ]);
    const pendingRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepositWorkspace.useMemo[pendingRows]": ()=>{
            const type = tab === "withdraw" ? "withdraw" : "deposit";
            var _pendingSourceData_items;
            return ((_pendingSourceData_items = pendingSourceData === null || pendingSourceData === void 0 ? void 0 : pendingSourceData.items) !== null && _pendingSourceData_items !== void 0 ? _pendingSourceData_items : []).filter({
                "DepositWorkspace.useMemo[pendingRows]": (p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPendingPayment"])(p, type)
            }["DepositWorkspace.useMemo[pendingRows]"]);
        }
    }["DepositWorkspace.useMemo[pendingRows]"], [
        pendingSourceData,
        tab
    ]);
    const historyFilterKey = "history|".concat(historyLimit);
    const { rows: historyItems, total: historyTotal, hasMore: historyHasMore, loadMore: historyLoadMore } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAccumulatedPages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAccumulatedPages"])({
        pageItems: paymentsData === null || paymentsData === void 0 ? void 0 : paymentsData.items,
        total: paymentsData === null || paymentsData === void 0 ? void 0 : paymentsData.total,
        page: historyPage,
        setPage: setHistoryPage,
        filterKey: historyFilterKey,
        isFetching: historyFetching
    });
    function onSideSelect(side) {
        if (side === "transactions") return;
        if (side === "deposit" || side === "withdraw" || side === "history") {
            setTab(side);
            if (side === "history") setHistoryPage(1);
            setFormError(null);
            setFormSuccess(null);
        }
    }
    async function onCancelPending(id) {
        setFormError(null);
        setFormSuccess(null);
        try {
            await cancelPayment({
                id
            }).unwrap();
            setFormSuccess(t("deposit.ok.cancelled"));
        } catch (err) {
            setFormError(extractApiError(err, tab === "withdraw" ? "withdraw" : "deposit", t));
        }
    }
    async function onSubmit(e) {
        e.preventDefault();
        setFormError(null);
        setFormSuccess(null);
        const n = Number(amount);
        if (!amount || Number.isNaN(n)) {
            setFormError(t("deposit.err.amount"));
            return;
        }
        if (n < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MIN_MMK"] || n > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MAX_MMK"]) {
            setFormError(t("deposit.err.range", {
                min: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MIN_MMK"].toLocaleString("en-US"),
                max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MAX_MMK"].toLocaleString("en-US")
            }));
            return;
        }
        if (!selectedMethod) {
            setFormError(t("deposit.err.noMethod"));
            return;
        }
        try {
            if (tab === "withdraw") {
                const name = accountName.trim();
                const phoneDigits = phone.replace(/\D/g, "");
                if (name.length < 2) {
                    setFormError(t("deposit.err.accountName"));
                    return;
                }
                if (phoneDigits.length < 6) {
                    setFormError(t("deposit.err.phone"));
                    return;
                }
                await createWithdraw({
                    amountMmk: String(n),
                    methodId: selectedMethod.id,
                    reference: phoneDigits,
                    playerNote: name
                }).unwrap();
                setFormSuccess(t("deposit.ok.withdraw"));
                setAccountName("");
                setPhone("");
            } else {
                const txnNo = transactionNo.trim();
                if (!txnNo) {
                    setFormError(t("deposit.err.txnNo"));
                    return;
                }
                await createDeposit({
                    amountMmk: String(n),
                    methodId: selectedMethod.id,
                    reference: txnNo
                }).unwrap();
                setFormSuccess(t("deposit.ok.deposit"));
                setTransactionNo("");
            }
            setAmount("5000");
        } catch (err) {
            setFormError(extractApiError(err, tab === "withdraw" ? "withdraw" : "deposit", t));
        }
    }
    var _selectedMethod_name;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex w-full flex-col gap-4 lg:flex-row lg:items-start lg:gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$WalletSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WalletSidebar"], {
                active: tab === "withdraw" ? "withdraw" : tab === "history" ? "history" : "deposit",
                balanceUsd: balanceUsd,
                mmkPerUsd: mmkPerUsd,
                bonusUsd: bonusUsd,
                onSelect: onSideSelect
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-5 shadow-[0_8px_26px_rgba(138,100,16,0.10)] sm:px-5 sm:py-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-end justify-between gap-3 border-b border-[#f0e2bc] pb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "font-[family-name:var(--font-cinzel)] text-[1.55rem] font-semibold tracking-[0.14em] text-[#2b1d08]",
                                                children: tab === "withdraw" ? t("deposit.withdrawTitle") : tab === "history" ? t("deposit.historyTitle") : t("deposit.title")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 238,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1.5 text-[0.9rem] text-[#9a8a68]",
                                                children: tab === "withdraw" ? t("deposit.withdrawSub") : tab === "history" ? t("deposit.historySub") : t("deposit.sub")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 245,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 237,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1 rounded-full border border-[#e7cf8f] bg-[#fdf8ec] p-1",
                                        children: [
                                            {
                                                key: "deposit",
                                                label: t("deposit.tab")
                                            },
                                            {
                                                key: "withdraw",
                                                label: t("deposit.withdrawTab")
                                            },
                                            {
                                                key: "history",
                                                label: t("deposit.historyTab")
                                            }
                                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setTab(item.key),
                                                className: "rounded-full px-3.5 py-2 text-[0.82rem] font-semibold transition ".concat(tab === item.key ? "bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] text-[#2b1d08] shadow-[0_3px_10px_rgba(196,154,42,0.35)]" : "text-[#7a6a45] hover:text-[#8a6410]"),
                                                children: item.label
                                            }, item.key, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 262,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 254,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            tab === "deposit" || tab === "withdraw" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_300px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        onSubmit: onSubmit,
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]",
                                                        children: t("deposit.amount")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center overflow-hidden rounded-xl border border-[#e7cf8f] bg-white shadow-[inset_0_1px_4px_rgba(138,100,16,0.08)] focus-within:border-[#c49a2a]",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                value: amount,
                                                                onChange: (e)=>setAmount(e.target.value.replace(/[^\d]/g, "")),
                                                                inputMode: "numeric",
                                                                className: "w-full bg-transparent px-3.5 py-3 text-[1.05rem] font-semibold text-[#2b1d08] outline-none"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 286,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "border-l border-[#f0e2bc] px-3.5 py-3 text-[0.85rem] font-bold text-[#a67c1a]",
                                                                children: "MMK"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 294,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 285,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1.5 text-[0.75rem] text-[#9a8a68]",
                                                        children: [
                                                            t("deposit.minMax", {
                                                                min: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MIN_MMK"].toLocaleString("en-US"),
                                                                max: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MAX_MMK"].toLocaleString("en-US")
                                                            }),
                                                            tab === "withdraw" ? t("deposit.walletApprox", {
                                                                balance: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$money$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatMmk"])(balanceUsd, mmkPerUsd)
                                                            }) : ""
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 298,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 281,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]",
                                                        children: tab === "withdraw" ? t("deposit.cashoutMethod") : t("deposit.method")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 312,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setMethodOpen((v)=>!v),
                                                        disabled: methodsLoading || methods.length === 0,
                                                        className: "flex w-full items-center justify-between rounded-xl border border-[#e7cf8f] bg-white px-3.5 py-3 text-left shadow-[inset_0_1px_4px_rgba(138,100,16,0.08)] disabled:opacity-60",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "flex items-center gap-2.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$MethodLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MethodLogo"], {
                                                                        logoUrl: selectedMethod === null || selectedMethod === void 0 ? void 0 : selectedMethod.logoUrl,
                                                                        name: selectedMethod === null || selectedMethod === void 0 ? void 0 : selectedMethod.name,
                                                                        size: 40
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                        lineNumber: 324,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-[0.95rem] font-medium text-[#2b1d08]",
                                                                        children: methodsLoading ? t("deposit.loadingMethods") : (_selectedMethod_name = selectedMethod === null || selectedMethod === void 0 ? void 0 : selectedMethod.name) !== null && _selectedMethod_name !== void 0 ? _selectedMethod_name : t("deposit.noMethods")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                        lineNumber: 329,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 323,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronIcon, {
                                                                open: methodOpen
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 335,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 317,
                                                        columnNumber: 19
                                                    }, this),
                                                    methodOpen && methods.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "absolute z-10 mt-1.5 w-full overflow-hidden rounded-xl border border-[#e7cf8f] bg-white shadow-[0_14px_34px_rgba(138,100,16,0.22)]",
                                                        children: methods.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    onClick: ()=>{
                                                                        setMethodId(m.id);
                                                                        setMethodOpen(false);
                                                                    },
                                                                    className: "flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-[0.92rem] text-[#2b1d08] hover:bg-[#fdf3d7]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$MethodLogo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MethodLogo"], {
                                                                            logoUrl: m.logoUrl,
                                                                            name: m.name,
                                                                            size: 40
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                            lineNumber: 349,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: [
                                                                                m.name,
                                                                                tab === "deposit" && m.phone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "mt-0.5 block text-[0.72rem] tabular-nums text-[#6f6046]",
                                                                                    children: m.phone
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                                    lineNumber: 354,
                                                                                    columnNumber: 33
                                                                                }, this) : null,
                                                                                tab === "deposit" && m.accountName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "mt-0.5 block text-[0.72rem] text-[#9a8a68]",
                                                                                    children: m.accountName
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                                    lineNumber: 359,
                                                                                    columnNumber: 33
                                                                                }, this) : null
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                            lineNumber: 350,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                    lineNumber: 341,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, m.id, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 340,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 338,
                                                        columnNumber: 21
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 311,
                                                columnNumber: 17
                                            }, this),
                                            tab === "deposit" && (selectedMethod === null || selectedMethod === void 0 ? void 0 : selectedMethod.phone) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-xl border border-[#e7cf8f] bg-[#fffaf0] px-3.5 py-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[0.72rem] font-bold tracking-[0.12em] text-[#a67c1a]",
                                                        children: t("deposit.phone")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 373,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-[1.05rem] font-semibold tabular-nums text-[#2b1d08]",
                                                        children: selectedMethod.phone
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 376,
                                                        columnNumber: 21
                                                    }, this),
                                                    selectedMethod.accountName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-[0.72rem] font-bold tracking-[0.12em] text-[#a67c1a]",
                                                        children: t("deposit.accountName")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 380,
                                                        columnNumber: 23
                                                    }, this) : null,
                                                    selectedMethod.accountName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-[0.92rem] text-[#6f6046]",
                                                        children: selectedMethod.accountName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 385,
                                                        columnNumber: 23
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 372,
                                                columnNumber: 19
                                            }, this) : null,
                                            tab === "withdraw" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]",
                                                                children: t("deposit.accountName")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 395,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                value: accountName,
                                                                onChange: (e)=>setAccountName(e.target.value),
                                                                placeholder: t("deposit.accountNamePh"),
                                                                className: "w-full rounded-xl border border-[#e7cf8f] bg-white px-3.5 py-3 text-[0.95rem] text-[#2b1d08] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]",
                                                                disabled: submitting
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 394,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]",
                                                                children: t("deposit.phone")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 407,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                value: phone,
                                                                onChange: (e)=>setPhone(e.target.value.replace(/[^\d+]/g, "")),
                                                                inputMode: "tel",
                                                                placeholder: "09xxxxxxxxx",
                                                                className: "w-full rounded-xl border border-[#e7cf8f] bg-white px-3.5 py-3 text-[0.95rem] text-[#2b1d08] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]",
                                                                disabled: submitting
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                                lineNumber: 410,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 406,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mb-1.5 block text-[0.78rem] font-bold tracking-[0.1em] text-[#a67c1a]",
                                                        children: t("deposit.txnNo")
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 424,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        value: transactionNo,
                                                        onChange: (e)=>setTransactionNo(e.target.value),
                                                        placeholder: t("deposit.txnNoPh"),
                                                        className: "w-full rounded-xl border border-[#e7cf8f] bg-white px-3.5 py-3 text-[0.95rem] text-[#2b1d08] outline-none placeholder:text-[#b3a582] focus:border-[#c49a2a]",
                                                        disabled: submitting
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 427,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 423,
                                                columnNumber: 19
                                            }, this),
                                            formError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rounded-xl border border-[#e57373]/60 bg-[#fdf0ef] px-3 py-2 text-[0.85rem] text-[#b42318]",
                                                children: formError
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 438,
                                                columnNumber: 19
                                            }, this) : null,
                                            formSuccess ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "rounded-xl border border-[#1f9d55]/40 bg-[#eefaf2] px-3 py-2 text-[0.85rem] text-[#157347]",
                                                children: formSuccess
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 443,
                                                columnNumber: 19
                                            }, this) : null,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: submitting,
                                                className: "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-4 py-3.5 text-[0.95rem] font-extrabold tracking-[0.12em] text-[#2b1d08] shadow-[0_6px_18px_rgba(196,154,42,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShieldIcon, {}, void 0, false, {
                                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                        lineNumber: 453,
                                                        columnNumber: 19
                                                    }, this),
                                                    submitting ? t("deposit.submitting") : tab === "withdraw" ? t("deposit.submitCashout") : t("deposit.submit")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 448,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 280,
                                        columnNumber: 15
                                    }, this),
                                    tab === "withdraw" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WithdrawInfoCard, {
                                        method: selectedMethod
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 463,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DepositInfoCard, {
                                        method: selectedMethod
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 465,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 279,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentsHistoryTable, {
                                items: historyItems,
                                loading: paymentsLoading && historyItems.length === 0,
                                loadingMore: historyFetching && historyPage > 1,
                                total: historyTotal,
                                hasMore: historyHasMore,
                                onLoadMore: historyLoadMore
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 469,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    tab === "deposit" || tab === "withdraw" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PendingRequestsTable, {
                        rows: pendingRows,
                        loading: pendingLoading,
                        cancelling: cancelling,
                        onCancel: onCancelPending,
                        onViewHistory: ()=>setTab("history"),
                        title: tab === "withdraw" ? t("deposit.pendingWithdraws") : t("deposit.pending")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 481,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        className: "flex flex-col gap-2 border-t border-[#f0e2bc] pt-4 text-[0.72rem] text-[#9a8a68] sm:flex-row sm:items-center sm:justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: t("deposit.footer.copy")
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 496,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "inline-flex items-center gap-2",
                                children: [
                                    t("deposit.footer.legal"),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShieldIcon, {
                                        small: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 499,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 497,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 495,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 225,
        columnNumber: 5
    }, this);
}
_s(DepositWorkspace, "DOdqFyaDnNfTvUgw7OoQRTF92pQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetPaymentMethodsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMyPaymentsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMyPaymentsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateDepositMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateWithdrawMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCancelPaymentMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAccumulatedPages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAccumulatedPages"]
    ];
});
_c = DepositWorkspace;
function DepositInfoCard(param) {
    let { method } = param;
    _s1();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    var _method_name;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "h-fit rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-4 shadow-[0_8px_26px_rgba(138,100,16,0.10)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-[0.82rem] font-bold tracking-[0.14em] text-[#8a6410]",
                children: t("deposit.infoTitle")
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 515,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "mt-4 space-y-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "clock",
                        label: t("deposit.processing"),
                        value: t("deposit.withinHour")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 519,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "bank",
                        label: t("deposit.dailyLimit"),
                        value: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MIN_MMK"].toLocaleString("en-US"), " – ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MAX_MMK"].toLocaleString("en-US"), " MMK")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 524,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "wallet",
                        label: t("deposit.agentMethod"),
                        value: (_method_name = method === null || method === void 0 ? void 0 : method.name) !== null && _method_name !== void 0 ? _method_name : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 529,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 518,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-4 text-[0.75rem] leading-relaxed text-[#9a8a68]",
                children: t("deposit.infoHint")
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 535,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 514,
        columnNumber: 5
    }, this);
}
_s1(DepositInfoCard, "uZyfTDL5l50aWwhHvO0Py2n2h8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c1 = DepositInfoCard;
function WithdrawInfoCard(param) {
    let { method } = param;
    _s2();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    var _method_name;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "h-fit rounded-2xl border border-[#e7cf8f] bg-white/95 px-4 py-4 shadow-[0_8px_26px_rgba(138,100,16,0.10)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-[0.82rem] font-bold tracking-[0.14em] text-[#8a6410]",
                children: t("deposit.withdrawInfoTitle")
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 550,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "mt-4 space-y-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "clock",
                        label: t("deposit.processing"),
                        value: t("deposit.withinHour")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 554,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "bank",
                        label: t("deposit.amountRange"),
                        value: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MIN_MMK"].toLocaleString("en-US"), " – ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$deposit$2d$mock$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPOSIT_MAX_MMK"].toLocaleString("en-US"), " MMK")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 559,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(InfoRow, {
                        icon: "wallet",
                        label: t("deposit.allowedMethod"),
                        value: (_method_name = method === null || method === void 0 ? void 0 : method.name) !== null && _method_name !== void 0 ? _method_name : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 564,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 553,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-4 text-[0.75rem] leading-relaxed text-[#9a8a68]",
                children: t("deposit.withdrawHint")
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 570,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 549,
        columnNumber: 5
    }, this);
}
_s2(WithdrawInfoCard, "uZyfTDL5l50aWwhHvO0Py2n2h8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c2 = WithdrawInfoCard;
function PendingRequestsTable(param) {
    let { rows, loading, cancelling, onCancel, onViewHistory, title } = param;
    _s3();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "overflow-hidden rounded-2xl border border-[#e7cf8f] bg-white/95 shadow-[0_8px_26px_rgba(138,100,16,0.10)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-2 border-b border-[#e7cf8f] px-4 py-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-[0.95rem] font-bold tracking-[0.08em] text-[#2b1d08]",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 597,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex min-w-6 items-center justify-center rounded-full bg-[linear-gradient(180deg,#f6e19a_0%,#dfbc55_55%,#c49a2a_100%)] px-1.5 py-0.5 text-[0.7rem] font-bold text-[#2b1d08]",
                                children: rows.length
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 600,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 596,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onViewHistory,
                        className: "text-[0.82rem] font-semibold text-[#a67c1a] hover:text-[#8a6410]",
                        children: t("deposit.viewHistory")
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 604,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 595,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2 p-3 md:hidden",
                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RowsSkeleton"], {
                        rows: 2
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 617,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 616,
                    columnNumber: 11
                }, this) : rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "py-8 text-center text-sm text-[#9a8a68]",
                    children: t("deposit.noPending")
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 620,
                    columnNumber: 11
                }, this) : rows.map((row)=>{
                    var _row_method, _row_reference;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-[#e7cf8f] bg-white px-3.5 py-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[0.78rem] text-[#9a8a68]",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPaymentDateTime"])(row.createdAt)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 631,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 truncate text-[0.9rem] text-[#2b1d08]",
                                                children: (_row_method = row.method) !== null && _row_method !== void 0 ? _row_method : "—"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 634,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-0.5 truncate font-mono text-[0.75rem] text-[#6f6046]",
                                                children: (_row_reference = row.reference) !== null && _row_reference !== void 0 ? _row_reference : "—"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 637,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 630,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-bold ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statusPillClass"])(row.status)),
                                        children: statusLabel(t, row.status)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 641,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 629,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2.5 flex items-center justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[1rem] font-bold tabular-nums ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$amount$2d$color$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["amountMmkColorClass"])(row.amountMmk)),
                                        children: [
                                            Number(row.amountMmk).toLocaleString("en-US"),
                                            " MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 648,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        disabled: cancelling,
                                        onClick: ()=>onCancel === null || onCancel === void 0 ? void 0 : onCancel(row.id),
                                        className: "rounded-full border border-[#e57373]/60 px-2.5 py-1 text-[0.72rem] font-semibold text-[#b42318] disabled:opacity-50",
                                        children: t("deposit.cancel")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 653,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 647,
                                columnNumber: 15
                            }, this)
                        ]
                    }, row.id, true, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 625,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 614,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden overflow-x-auto md:block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full min-w-[720px] text-left text-[0.88rem]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: "border-b border-[#f0e2bc] text-[0.68rem] tracking-[0.12em] text-[#9a8a68]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.txn")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 672,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.date")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 673,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.method")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 674,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.amount")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 675,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.status")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 676,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.action")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 677,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 671,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                            lineNumber: 670,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: 6,
                                    className: "px-4 py-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RowsSkeleton"], {
                                        rows: 2
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 684,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 683,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 682,
                                columnNumber: 15
                            }, this) : rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: 6,
                                    className: "px-4 py-8 text-center text-[#9a8a68]",
                                    children: t("deposit.noPending")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 689,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 688,
                                columnNumber: 15
                            }, this) : rows.map((row)=>{
                                var _row_reference, _row_method;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-t border-[#f5ead2] text-[#2b1d08]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 font-mono text-[0.82rem] text-[#6f6046]",
                                            children: (_row_reference = row.reference) !== null && _row_reference !== void 0 ? _row_reference : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 699,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "whitespace-nowrap px-4 py-3.5 text-[#4a3f2a]",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPaymentDateTime"])(row.createdAt)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 702,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: (_row_method = row.method) !== null && _row_method !== void 0 ? _row_method : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 705,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 font-semibold tabular-nums ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$amount$2d$color$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["amountMmkColorClass"])(row.amountMmk)),
                                            children: Number(row.amountMmk).toLocaleString("en-US")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 706,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold tracking-wide ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statusPillClass"])(row.status)),
                                                children: statusLabel(t, row.status)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 712,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 711,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                disabled: cancelling,
                                                onClick: ()=>onCancel === null || onCancel === void 0 ? void 0 : onCancel(row.id),
                                                className: "rounded-full border border-[#e57373]/60 px-2.5 py-1 text-[0.72rem] font-semibold text-[#b42318] transition hover:bg-[#fdf0ef] disabled:opacity-50",
                                                children: t("deposit.cancel")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 719,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 718,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, row.id, true, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 695,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                            lineNumber: 680,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 669,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 668,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 594,
        columnNumber: 5
    }, this);
}
_s3(PendingRequestsTable, "uZyfTDL5l50aWwhHvO0Py2n2h8Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"]
    ];
});
_c3 = PendingRequestsTable;
function PaymentsHistoryTable(param) {
    let { items, loading, loadingMore, total, hasMore, onLoadMore } = param;
    _s4();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"])();
    const sentinelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInfiniteSentinel"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PaymentsHistoryTable.useInfiniteSentinel[sentinelRef]": ()=>onLoadMore()
    }["PaymentsHistoryTable.useInfiniteSentinel[sentinelRef]"], [
        onLoadMore
    ]), hasMore && !loading && !loadingMore);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mt-5 overflow-hidden rounded-2xl border border-[#e7cf8f] bg-white/95 shadow-[0_8px_26px_rgba(138,100,16,0.10)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-[#f0e2bc] px-4 py-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[0.8rem] text-[#9a8a68]",
                    children: [
                        t("deposit.showing", {
                            shown: items.length,
                            total
                        }),
                        hasMore ? t("deposit.scrollMore") : ""
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 762,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 761,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2 p-3 md:hidden",
                children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RowsSkeleton"], {
                        rows: 3
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 771,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 770,
                    columnNumber: 11
                }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "py-8 text-center text-sm text-[#9a8a68]",
                    children: t("deposit.noHistory")
                }, void 0, false, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 774,
                    columnNumber: 11
                }, this) : items.map((row)=>{
                    var _row_method, _row_reference;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-[#e7cf8f] bg-white/95 px-3.5 py-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[0.75rem] text-[#6f6046]",
                                                children: [
                                                    row.type === "withdraw" ? t("deposit.type.cashout") : t("deposit.type.deposit"),
                                                    " · ",
                                                    (_row_method = row.method) !== null && _row_method !== void 0 ? _row_method : "—"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 785,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-[0.78rem] text-[#9a8a68]",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPaymentDateTime"])(row.createdAt)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 792,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-0.5 truncate font-mono text-[0.72rem] text-[#9a8a68]",
                                                children: (_row_reference = row.reference) !== null && _row_reference !== void 0 ? _row_reference : "—"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 795,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 784,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "shrink-0 rounded-full border px-2 py-0.5 text-[0.65rem] font-bold ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statusPillClass"])(row.status)),
                                        children: statusLabel(t, row.status)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 799,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 783,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-[1rem] font-bold tabular-nums ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$amount$2d$color$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["amountMmkColorClass"])(row.amountMmk)),
                                children: [
                                    Number(row.amountMmk).toLocaleString("en-US"),
                                    " MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 805,
                                columnNumber: 15
                            }, this)
                        ]
                    }, row.id, true, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 779,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 768,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden overflow-x-auto md:block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full min-w-[760px] text-left text-[0.88rem]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: "border-b border-[#f0e2bc] text-[0.68rem] tracking-[0.12em] text-[#9a8a68]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.date")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 819,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.type")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 820,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.method")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 821,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.txn")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 822,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.details")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 823,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.amount")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 824,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-semibold",
                                        children: t("deposit.col.status")
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 825,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 818,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                            lineNumber: 817,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: 7,
                                    className: "px-4 py-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RowsSkeleton"], {
                                        rows: 3
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                        lineNumber: 832,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 831,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 830,
                                columnNumber: 15
                            }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: 7,
                                    className: "px-4 py-8 text-center text-[#9a8a68]",
                                    children: t("deposit.noHistory")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 837,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                lineNumber: 836,
                                columnNumber: 15
                            }, this) : items.map((row)=>{
                                var _row_method, _row_reference, _row_playerNote;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-t border-[#f5ead2] text-[#2b1d08]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "whitespace-nowrap px-4 py-3.5 text-[#4a3f2a]",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPaymentDateTime"])(row.createdAt)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 847,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: row.type === "withdraw" ? t("deposit.type.cashout") : t("deposit.type.deposit")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 850,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: (_row_method = row.method) !== null && _row_method !== void 0 ? _row_method : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 855,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 font-mono text-[0.82rem] text-[#6f6046]",
                                            children: (_row_reference = row.reference) !== null && _row_reference !== void 0 ? _row_reference : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 856,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 text-[0.82rem] text-[#6f6046]",
                                            children: row.type === "withdraw" ? (_row_playerNote = row.playerNote) !== null && _row_playerNote !== void 0 ? _row_playerNote : "—" : "—"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 859,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 font-semibold tabular-nums ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$amount$2d$color$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["amountMmkColorClass"])(row.amountMmk)),
                                            children: Number(row.amountMmk).toLocaleString("en-US")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 862,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex rounded-full border px-2.5 py-1 text-[0.7rem] font-bold tracking-wide ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$payment$2d$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["statusPillClass"])(row.status)),
                                                children: statusLabel(t, row.status)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                                lineNumber: 868,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                            lineNumber: 867,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, row.id, true, {
                                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                                    lineNumber: 843,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                            lineNumber: 828,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                    lineNumber: 816,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 815,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: sentinelRef,
                className: "px-4 py-3 text-center text-[0.75rem] text-[#9a8a68]",
                children: loadingMore ? t("deposit.loadingMore") : hasMore ? t("deposit.scrollHint") : null
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 881,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 760,
        columnNumber: 5
    }, this);
}
_s4(PaymentsHistoryTable, "d/JrXQ6VCcW4brYuFVnzXj2zkD8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useT"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInfiniteSentinel$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInfiniteSentinel"]
    ];
});
_c4 = PaymentsHistoryTable;
function statusLabel(t, status) {
    const key = "deposit.status.".concat(status.toLowerCase());
    const known = [
        "deposit.status.pending",
        "deposit.status.approved",
        "deposit.status.rejected",
        "deposit.status.cancelled"
    ];
    return known.includes(key) ? t(key) : status.toUpperCase();
}
function extractApiError(err) {
    let kind = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "deposit", t = arguments.length > 2 ? arguments[2] : void 0;
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    if (t) {
        return kind === "withdraw" ? t("deposit.err.submitWithdraw") : t("deposit.err.submitDeposit");
    }
    return kind === "withdraw" ? "Could not submit withdraw request. Please try again." : "Could not submit deposit request. Please try again.";
}
function InfoRow(param) {
    let { icon, label, value } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex items-start gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e7cf8f] bg-[#fffaf0] text-[#a67c1a]",
                children: [
                    icon === "clock" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ClockIcon, {}, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 941,
                        columnNumber: 29
                    }, this) : null,
                    icon === "bank" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BankIcon, {}, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 942,
                        columnNumber: 28
                    }, this) : null,
                    icon === "wallet" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WalletGlyph, {}, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 943,
                        columnNumber: 30
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 940,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.72rem] font-semibold tracking-wide text-[#9a8a68]",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 946,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-[0.9rem] font-semibold text-[#2b1d08]",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                        lineNumber: 949,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 945,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 939,
        columnNumber: 5
    }, this);
}
_c5 = InfoRow;
function ChevronIcon(param) {
    let { open } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "#a67c1a",
        strokeWidth: "1.8",
        className: "transition ".concat(open ? "rotate-180" : ""),
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 9 6 6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
            lineNumber: 967,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 957,
        columnNumber: 5
    }, this);
}
_c6 = ChevronIcon;
function ShieldIcon(param) {
    let { small = false } = param;
    const size = small ? 12 : 16;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3 5 6v6c0 5 3.5 8 7 9 3.5-1 7-4 7-9V6l-7-3Z"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 984,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m9 12 2 2 4-4"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 985,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 975,
        columnNumber: 5
    }, this);
}
_c7 = ShieldIcon;
function ClockIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "8"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 993,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 8v4.5L15 15"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 994,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 992,
        columnNumber: 5
    }, this);
}
_c8 = ClockIcon;
function BankIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 18h18M12 4l9 6H3l9-6Z"
        }, void 0, false, {
            fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
            lineNumber: 1002,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 1001,
        columnNumber: 5
    }, this);
}
_c9 = BankIcon;
function WalletGlyph() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "6",
                width: "18",
                height: "13",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 1010,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 10h18M16 14.5h2"
            }, void 0, false, {
                fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
                lineNumber: 1011,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/deposit/DepositWorkspace.tsx",
        lineNumber: 1009,
        columnNumber: 5
    }, this);
}
_c10 = WalletGlyph;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10;
__turbopack_context__.k.register(_c, "DepositWorkspace");
__turbopack_context__.k.register(_c1, "DepositInfoCard");
__turbopack_context__.k.register(_c2, "WithdrawInfoCard");
__turbopack_context__.k.register(_c3, "PendingRequestsTable");
__turbopack_context__.k.register(_c4, "PaymentsHistoryTable");
__turbopack_context__.k.register(_c5, "InfoRow");
__turbopack_context__.k.register(_c6, "ChevronIcon");
__turbopack_context__.k.register(_c7, "ShieldIcon");
__turbopack_context__.k.register(_c8, "ClockIcon");
__turbopack_context__.k.register(_c9, "BankIcon");
__turbopack_context__.k.register(_c10, "WalletGlyph");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/deposit/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DepositPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$AuthGuard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/AuthGuard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/lobby/LobbyHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$DepositWorkspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/deposit/DepositWorkspace.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/authApi.ts [app-client] (ecmascript)");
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
function DepositPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$AuthGuard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthGuard"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DepositLoading, {}, void 0, false, {
                fileName: "[project]/src/app/deposit/page.tsx",
                lineNumber: 18,
                columnNumber: 27
            }, void 0),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DepositView, {}, void 0, false, {
                fileName: "[project]/src/app/deposit/page.tsx",
                lineNumber: 19,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/deposit/page.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/deposit/page.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_c = DepositPage;
function DepositView() {
    var _me_balance, _me_balance1, _me_balance2;
    _s();
    const search = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const { data: me } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"])();
    const { data: rateData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetRateQuery"])();
    const tabParam = search.get("tab");
    const initialTab = tabParam === "withdraw" || tabParam === "history" ? tabParam : "deposit";
    var _me_balance_realBalance, _rateData_mmkPerUsd, _me_balance_realBalance1, _me_balance_bonusMoney, _rateData_mmkPerUsd1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-screen w-full text-[#2b1d08]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "fixed inset-0 z-0 bg-[#fdf8ec]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: "/brand/login-bg-white-gold.jpg",
                    alt: "",
                    className: "h-full w-full object-cover"
                }, void 0, false, {
                    fileName: "[project]/src/app/deposit/page.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/deposit/page.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$lobby$2f$LobbyHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LobbyHeader"], {
                        active: "deposit",
                        balanceUsd: (_me_balance_realBalance = me === null || me === void 0 ? void 0 : (_me_balance = me.balance) === null || _me_balance === void 0 ? void 0 : _me_balance.realBalance) !== null && _me_balance_realBalance !== void 0 ? _me_balance_realBalance : "0",
                        mmkPerUsd: (_rateData_mmkPerUsd = rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) !== null && _rateData_mmkPerUsd !== void 0 ? _rateData_mmkPerUsd : "4500"
                    }, void 0, false, {
                        fileName: "[project]/src/app/deposit/page.tsx",
                        lineNumber: 47,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "w-full px-3 pb-6 pt-4 sm:px-4 lg:px-5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$deposit$2f$DepositWorkspace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DepositWorkspace"], {
                            balanceUsd: (_me_balance_realBalance1 = me === null || me === void 0 ? void 0 : (_me_balance1 = me.balance) === null || _me_balance1 === void 0 ? void 0 : _me_balance1.realBalance) !== null && _me_balance_realBalance1 !== void 0 ? _me_balance_realBalance1 : "0",
                            bonusUsd: (_me_balance_bonusMoney = me === null || me === void 0 ? void 0 : (_me_balance2 = me.balance) === null || _me_balance2 === void 0 ? void 0 : _me_balance2.bonusMoney) !== null && _me_balance_bonusMoney !== void 0 ? _me_balance_bonusMoney : "0",
                            mmkPerUsd: (_rateData_mmkPerUsd1 = rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) !== null && _rateData_mmkPerUsd1 !== void 0 ? _rateData_mmkPerUsd1 : "4500",
                            initialTab: initialTab
                        }, void 0, false, {
                            fileName: "[project]/src/app/deposit/page.tsx",
                            lineNumber: 54,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/deposit/page.tsx",
                        lineNumber: 53,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/deposit/page.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/deposit/page.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(DepositView, "hU4wnUBlifbtp8uip5i21Z1ml8U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMeQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetRateQuery"]
    ];
});
_c1 = DepositView;
function DepositLoading() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandedChecking"], {
        message: "Loading…"
    }, void 0, false, {
        fileName: "[project]/src/app/deposit/page.tsx",
        lineNumber: 67,
        columnNumber: 10
    }, this);
}
_c2 = DepositLoading;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "DepositPage");
__turbopack_context__.k.register(_c1, "DepositView");
__turbopack_context__.k.register(_c2, "DepositLoading");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_4bd64c52._.js.map