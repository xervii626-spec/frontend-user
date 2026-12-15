module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/store/hooks.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector,
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
;
const useAppDispatch = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDispatch"].withTypes();
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"].withTypes();
const useAppStore = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useStore"].withTypes();
}),
"[project]/src/components/ui/Skeleton.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
;
;
function SkeletonBar({ className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": true,
        className: `animate-pulse rounded-md bg-[#2a2418] ${className}`
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Skeleton.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
function BrandedChecking({ message }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/brand/login-bg-white-gold.jpg",
                alt: "",
                "aria-hidden": true,
                className: "absolute inset-0 h-full w-full object-cover opacity-[0.14] brightness-[0.55] contrast-125 saturate-75"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.90)_100%)]"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex flex-col items-center px-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tracking-[0.22em] text-[#e8c547]",
                        children: "SHWE DUNN"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 h-8 w-8 animate-spin rounded-full border-[3px] border-[#d4af37]/35 border-t-[#e8c547]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-[0.85rem] font-medium tracking-wide text-[#9a8a68]",
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 w-52 space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3 w-full"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "mx-auto h-3 w-3/4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
function QuestCardSkeleton() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full rounded-2xl border border-[#d4af37]/28 bg-[#141414]/95 px-4 py-4 shadow-[0_8px_26px_rgba(0,0,0,0.35)] sm:px-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "h-5 w-2/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                className: "mt-2 h-3.5 w-3/5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Skeleton.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 flex flex-wrap items-end gap-x-8 gap-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-2.5 w-12"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-2.5 w-12"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-[160px] flex-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
function RowsSkeleton({ rows = 3 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-2.5",
        "aria-hidden": true,
        children: Array.from({
            length: rows
        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3 px-1 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                                className: "h-3.5 w-2/5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Skeleton.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
                        className: "h-4 w-24 shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Skeleton.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkeletonBar, {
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
}),
"[project]/src/components/auth/GuestOnly.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GuestOnly",
    ()=>GuestOnly
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Skeleton.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function GuestOnly({ children }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { accessToken, hydrated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((s)=>s.auth);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        if (accessToken) {
            router.replace("/games");
        }
    }, [
        hydrated,
        accessToken,
        router
    ]);
    if (!hydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BrandedChecking"], {
            message: "Loading…"
        }, void 0, false, {
            fileName: "[project]/src/components/auth/GuestOnly.tsx",
            lineNumber: 21,
            columnNumber: 12
        }, this);
    }
    if (accessToken) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BrandedChecking"], {
            message: "Redirecting…"
        }, void 0, false, {
            fileName: "[project]/src/components/auth/GuestOnly.tsx",
            lineNumber: 25,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
}),
"[project]/src/components/brand/SdLogo.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SdLogo",
    ()=>SdLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
;
;
function SdLogo({ size = 44, className = "", showWordmark = false, wordmarkSize = "sm", tone = "light" }) {
    const titleClass = wordmarkSize === "lg" ? "text-xl tracking-[0.14em] md:text-2xl" : wordmarkSize === "md" ? "text-[0.95rem] tracking-[0.14em] md:text-[1.05rem]" : "text-[0.78rem] tracking-[0.16em] md:text-[0.85rem]";
    const subClass = wordmarkSize === "lg" ? "text-[0.62rem] tracking-[0.3em]" : wordmarkSize === "md" ? "text-[0.58rem] tracking-[0.28em]" : "text-[0.55rem] tracking-[0.28em]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `flex items-center gap-3.5 ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                src: "/brand/sd-logo-gold.png",
                alt: "Shwe Dunn",
                width: size,
                height: size,
                className: "object-contain drop-shadow-[0_4px_14px_rgba(196,154,42,0.35)]",
                priority: true
            }, void 0, false, {
                fileName: "[project]/src/components/brand/SdLogo.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            showWordmark ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "leading-[1.15]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: `font-[family-name:var(--font-cinzel)] font-semibold ${tone === "dark" ? "text-[#e8c547]" : "text-[#2b1d08]"} ${titleClass}`,
                        children: "SHWE DUNN"
                    }, void 0, false, {
                        fileName: "[project]/src/components/brand/SdLogo.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: `font-[family-name:var(--font-cinzel)] text-[#a67c1a] ${subClass}`,
                        children: "ONLINE CASINO"
                    }, void 0, false, {
                        fileName: "[project]/src/components/brand/SdLogo.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/brand/SdLogo.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/brand/SdLogo.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/i18n/messages.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    return catalogs[locale]?.[key] ?? catalogs.en[key] ?? key;
}
function translateVars(locale, key, vars) {
    return translate(locale, key).replace(/\{(\w+)\}/g, (_, k)=>vars[k] !== undefined ? String(vars[k]) : `{${k}}`);
}
}),
"[project]/src/hooks/useT.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useT",
    ()=>useT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/messages.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function useT() {
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((s)=>s.locale.locale);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key, vars)=>vars ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["translateVars"])(locale, key, vars) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["translate"])(locale, key), [
        locale
    ]);
}
}),
"[project]/src/components/locale/LanguageSwitcher.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageSwitcher",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/locale.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/locale/localeSlice.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function LanguageSwitcher({ tone = "light", className = "" }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useT"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppSelector"])((s)=>s.locale.locale);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const listId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useId"])();
    const current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["localeMeta"])(locale);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        function onDoc(e) {
            if (!rootRef.current?.contains(e.target)) setOpen(false);
        }
        function onKey(e) {
            if (e.key === "Escape") setOpen(false);
        }
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
        return ()=>{
            document.removeEventListener("mousedown", onDoc);
            document.removeEventListener("keydown", onKey);
        };
    }, [
        open
    ]);
    function pick(next) {
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$locale$2f$localeSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setLocale"])(next));
        setOpen(false);
    }
    const btn = tone === "dark" ? "border-[#d4af37]/45 bg-black/35 text-[#e8c547] hover:border-[#d4af37] hover:bg-black/50" : "border-[#d4af37]/55 bg-white/85 text-[#2b1d08] hover:border-[#c49a2a] hover:bg-white";
    const menu = tone === "dark" ? "border-[#d4af37]/35 bg-[#0a1612] text-[#f5efe0]" : "border-[#e7cf8f] bg-white text-[#2b1d08]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `relative ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-haspopup": "listbox",
                "aria-expanded": open,
                "aria-controls": listId,
                onClick: ()=>setOpen((v)=>!v),
                className: `inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.06em] shadow-sm transition sm:px-3 sm:py-2 sm:text-[0.78rem] ${btn}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: current.short
                    }, void 0, false, {
                        fileName: "[project]/src/components/locale/LanguageSwitcher.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 12 12",
                        className: `h-3 w-3 opacity-70 transition ${open ? "rotate-180" : ""}`,
                        "aria-hidden": true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                id: listId,
                role: "listbox",
                "aria-label": t("lang.label"),
                className: `absolute right-0 z-50 mt-1.5 min-w-[10.5rem] overflow-hidden rounded-xl border py-1 shadow-lg ${menu}`,
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$locale$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LOCALES"].map((item)=>{
                    const active = item.id === locale;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        role: "option",
                        "aria-selected": active,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>pick(item.id),
                            className: `flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition ${active ? tone === "dark" ? "bg-[#d4af37]/18 text-[#e8c547]" : "bg-[#fdf3d7] text-[#8a6410]" : tone === "dark" ? "hover:bg-white/5" : "hover:bg-[#faf6ea]"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
}),
"[project]/src/components/layout/SiteHeader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$brand$2f$SdLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/brand/SdLogo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$locale$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/locale/LanguageSwitcher.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const NAV = [
    {
        key: "nav.home",
        href: "/login",
        active: true
    },
    {
        key: "nav.casino",
        href: "#"
    },
    {
        key: "nav.liveCasino",
        href: "#"
    },
    {
        key: "nav.slots",
        href: "#"
    },
    {
        key: "nav.promotions",
        href: "#"
    },
    {
        key: "nav.vip",
        href: "#"
    },
    {
        key: "nav.about",
        href: "#"
    }
];
function SiteHeader({ tone = "dark" }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useT"])();
    const dark = tone === "dark";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `relative z-20 ${dark ? "bg-gradient-to-b from-black/55 to-transparent" : "bg-gradient-to-b from-white/70 to-transparent"}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto flex h-[92px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/login",
                    className: "shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$brand$2f$SdLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SdLogo"], {
                        size: 72,
                        showWordmark: true,
                        wordmarkSize: "lg",
                        tone: dark ? "dark" : "light"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/SiteHeader.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-4 sm:gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "hidden items-center gap-7 xl:gap-9 lg:flex",
                            children: NAV.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    "data-active": item.active ? "true" : "false",
                                    className: dark ? "sd-nav-link-dark" : "sd-nav-link",
                                    children: t(item.key)
                                }, item.key, false, {
                                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$locale$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LanguageSwitcher"], {
                            tone: dark ? "dark" : "light"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/SiteHeader.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/SiteHeader.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/SiteHeader.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/SiteHeader.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/auth/LoginHero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LoginHero",
    ()=>LoginHero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-ssr] (ecmascript)");
"use client";
;
;
const TRUST = [
    {
        titleKey: "login.trust.secure",
        descKey: "login.trust.secureDesc",
        icon: "shield"
    },
    {
        titleKey: "login.trust.payouts",
        descKey: "login.trust.payoutsDesc",
        icon: "trophy"
    },
    {
        titleKey: "login.trust.licensed",
        descKey: "login.trust.licensedDesc",
        icon: "medal"
    },
    {
        titleKey: "login.trust.support",
        descKey: "login.trust.supportDesc",
        icon: "headset"
    }
];
function LoginHero() {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sd-animate-in flex w-full max-w-[640px] flex-col items-start",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "font-[family-name:var(--font-cinzel)] text-[2.6rem] font-semibold leading-none tracking-[0.12em] text-[#e8c547] md:text-[3.35rem] lg:text-[3.6rem]",
                children: "SHWE DUNN"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 font-[family-name:var(--font-cinzel)] text-[0.95rem] font-medium tracking-[0.42em] text-[#a67c1a] md:text-[1.05rem]",
                children: t("login.brandSub")
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "my-5 flex w-full max-w-[420px] items-center gap-3 text-[#c49a2a]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-px flex-1 bg-gradient-to-r from-[#d4af37]/15 via-[#d4af37]/90 to-[#d4af37]/55"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-block size-2.5 rotate-45 bg-[#c49a2a] shadow-[0_0_10px_rgba(196,154,42,0.45)]",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-px flex-1 bg-gradient-to-l from-[#d4af37]/15 via-[#d4af37]/90 to-[#d4af37]/55"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-[family-name:var(--font-cinzel)] text-[1.85rem] font-semibold leading-tight md:text-[2.25rem]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[#f5efe0]",
                        children: [
                            t("login.playAt"),
                            " "
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bg-[linear-gradient(180deg,#f6e19a_0%,#d4af37_55%,#a67c1a_100%)] bg-clip-text text-transparent",
                        children: "Shwe Dunn"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-3 max-w-lg text-[1.02rem] leading-relaxed text-[#9a8a68]",
                children: [
                    t("login.tagline"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {
                        className: "hidden sm:block"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    t("login.tagline2")
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-10 grid w-full max-w-[760px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3",
                children: TRUST.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-start gap-3 lg:px-2 ${i > 0 ? "lg:border-l lg:border-[#d4af37]/35" : ""}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-12 w-12 shrink-0 items-center justify-center text-[#e8c547] sm:h-14 sm:w-14",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TrustIcon, {
                                    name: item.icon
                                }, void 0, false, {
                                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/LoginHero.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1 pt-0.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.78rem] font-bold leading-[1.55] tracking-[0.02em] text-[#f5efe0]",
                                        children: t(item.titleKey)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1.5 text-[0.72rem] leading-[1.6] text-[#9a8a68]",
                                        children: t(item.descKey)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/LoginHero.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this)
                        ]
                    }, item.titleKey, true, {
                        fileName: "[project]/src/components/auth/LoginHero.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginHero.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
function TrustIcon({ name }) {
    const common = {
        width: 48,
        height: 48,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.35,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    if (name === "shield") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 2.5 20 5.8v6.2c0 5.4-3.5 9.2-8 10.3-4.5-1.1-8-4.9-8-10.3V5.8L12 2.5Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m8.5 12 2.4 2.4 4.6-4.8"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 109,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/auth/LoginHero.tsx",
            lineNumber: 107,
            columnNumber: 7
        }, this);
    }
    if (name === "trophy") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 3.5h8v4a4 4 0 0 1-8 0v-4Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M8 5H4.8A2.3 2.3 0 0 0 7 9.2M16 5h3.2A2.3 2.3 0 0 1 17 9.2"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M10 18.5h4M12 11.5v7M9 21.5h6"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/auth/LoginHero.tsx",
            lineNumber: 115,
            columnNumber: 7
        }, this);
    }
    if (name === "medal") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ...common,
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m8.5 2.8 3.5 4.2 3.5-4.2"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 125,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "13.2",
                    r: "5.2"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 11.2v2l1.4 1.4"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginHero.tsx",
                    lineNumber: 127,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/auth/LoginHero.tsx",
            lineNumber: 124,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...common,
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 12.8v-1.3A8.2 8.2 0 0 1 20 11.5v1.3"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 133,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 12.8a2.3 2.3 0 0 0 2.3 2.3H8v-4.2H6.3A2.3 2.3 0 0 0 4 12.8ZM20 12.8a2.3 2.3 0 0 1-2.3 2.3H16v-4.2h1.7a2.3 2.3 0 0 1 2.3 2.2Z"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 18.2v2.5M9.2 20.7h5.6"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginHero.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginHero.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/store/api/authApi.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-ssr] (ecmascript)");
;
const authApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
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
}),
"[project]/src/store/api/settingsApi.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "settingsApi",
    ()=>settingsApi,
    "useGetPublicSettingsQuery",
    ()=>useGetPublicSettingsQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-ssr] (ecmascript)");
;
const settingsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getPublicSettings: build.query({
                query: ()=>"/settings/public"
            })
        })
});
const { useGetPublicSettingsQuery } = settingsApi;
}),
"[project]/src/lib/daily-login-prompt.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const payload = undefined;
}
function readDailyLoginPrompt() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function clearDailyLoginPrompt() {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
const DISMISS_KEY = "sd_daily_login_dismissed";
function readDismissedClaimDate() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function dismissClaimDate(claimDate) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
}),
"[project]/src/components/auth/LoginForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LoginForm",
    ()=>LoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/authApi.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/settingsApi.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/features/auth/authSlice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-storage.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/daily-login-prompt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$brand$2f$SdLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/brand/SdLogo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-ssr] (ecmascript)");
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
function parseApiError(err, t) {
    if (!err || typeof err !== "object") return t("login.err.generic");
    const e = err;
    const msg = e.data?.message;
    if (Array.isArray(msg)) return msg.join(", ");
    if (typeof msg === "string") return msg;
    if (e.status === "FETCH_ERROR") return t("login.err.unreachable");
    return t("login.err.invalid");
}
function LoginForm() {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useT"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const [login, { isLoading }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$authApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLoginMutation"])();
    const { data: publicSettings } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetPublicSettingsQuery"])();
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [showPassword, setShowPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [remember, setRemember] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const registerUrl = publicSettings?.telegramRegisterUrl?.trim() || "";
    function onRegisterClick() {
        if (!registerUrl) return;
        window.open(registerUrl, "_blank", "noopener,noreferrer");
    }
    const canSubmit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>username.trim().length >= 3 && password.length >= 6 && !isLoading, [
        username,
        password,
        isLoading
    ]);
    async function onSubmit(e) {
        e.preventDefault();
        setError(null);
        if (!canSubmit) return;
        try {
            const res = await login({
                username: username.trim(),
                password
            }).unwrap();
            const player = {
                id: res.player.id,
                username: res.player.username,
                nickname: res.player.nickname,
                currency: res.player.currency,
                country: res.player.country ?? null,
                isBlocked: res.player.isBlocked
            };
            if (!res.refreshToken) {
                setError(t("login.err.noRefresh"));
                return;
            }
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$features$2f$auth$2f$authSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setCredentials"])({
                accessToken: res.accessToken,
                refreshToken: res.refreshToken,
                player,
                remember
            }));
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveAuthSession"])({
                accessToken: res.accessToken,
                refreshToken: res.refreshToken,
                player,
                remember
            });
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$daily$2d$login$2d$prompt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveDailyLoginPrompt"])(res.dailyLogin);
            router.replace("/games");
        } catch (err) {
            setError(parseApiError(err, t));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "sd-login-card sd-animate-in-delay relative w-full max-w-[460px] rounded-[20px] border border-[#d4af37]/35 bg-[#141414]/95 px-6 py-6 backdrop-blur-[10px] md:px-7 md:py-7",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-5 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$brand$2f$SdLogo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SdLogo"], {
                        size: 96,
                        tone: "dark",
                        className: "mx-auto mb-3 justify-center"
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.16em] text-[#e8c547] md:text-[1.6rem]",
                        children: t("login.welcome")
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1.5 text-[0.85rem] text-[#9a8a68]",
                        children: t("login.welcomeSub")
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "alert",
                className: "mb-4 rounded-xl border border-[#e57373]/40 bg-[#2a1212] px-3 py-2.5 text-center text-sm text-[#ff8f8f]",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 116,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "space-y-3.5",
                onSubmit: onSubmit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1.5 block text-[0.65rem] font-semibold tracking-[0.18em] text-[#e8c547]",
                                children: t("login.username")
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a67c1a]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UserIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/auth/LoginForm.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "username",
                                        autoComplete: "username",
                                        value: username,
                                        onChange: (e)=>setUsername(e.target.value),
                                        placeholder: t("login.usernamePh"),
                                        disabled: isLoading,
                                        className: "sd-input w-full rounded-xl border border-[#d4af37]/35 bg-[#0f0f0f] py-[0.7rem] pl-10 pr-3 text-sm text-[#f5efe0] placeholder:text-[#6a5f48] disabled:opacity-60"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1.5 block text-[0.65rem] font-semibold tracking-[0.18em] text-[#e8c547]",
                                children: t("login.password")
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#a67c1a]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/auth/LoginForm.tsx",
                                            lineNumber: 152,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: showPassword ? "text" : "password",
                                        name: "password",
                                        autoComplete: "current-password",
                                        value: password,
                                        onChange: (e)=>setPassword(e.target.value),
                                        placeholder: t("login.passwordPh"),
                                        disabled: isLoading,
                                        className: "sd-input w-full rounded-xl border border-[#d4af37]/35 bg-[#0f0f0f] py-[0.7rem] pl-10 pr-10 text-sm text-[#f5efe0] placeholder:text-[#6a5f48] disabled:opacity-60"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": showPassword ? t("login.hidePassword") : t("login.showPassword"),
                                        onClick: ()=>setShowPassword((v)=>!v),
                                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-[#a67c1a]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EyeIcon, {
                                            open: showPassword
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/auth/LoginForm.tsx",
                                            lineNumber: 172,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 164,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-3 pt-0.5 text-[0.8rem]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "inline-flex cursor-pointer items-center gap-2 text-[#9a8a68]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: remember,
                                        onChange: (e)=>setRemember(e.target.checked),
                                        className: "size-3.5 rounded-sm accent-[#c49a2a]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    t("login.remember")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[0.75rem] text-[#8a8070]",
                                children: t("login.resetHint")
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: !canSubmit,
                        className: "sd-gold-btn mt-0.5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[0.82rem] font-extrabold tracking-[0.18em] text-[#2b1d08] disabled:cursor-not-allowed disabled:opacity-55",
                        children: [
                            isLoading ? t("login.signingIn") : t("login.signIn"),
                            !isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "text-base font-bold",
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/components/auth/LoginForm.tsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            registerUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-5 text-center text-[0.85rem] text-[#9a8a68]",
                children: [
                    t("login.newUser"),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onRegisterClick,
                        className: "inline-flex min-h-11 items-center font-semibold text-[#e8c547] underline-offset-2 hover:underline",
                        children: t("login.registerTg")
                    }, void 0, false, {
                        fileName: "[project]/src/components/auth/LoginForm.tsx",
                        lineNumber: 209,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 207,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-5 text-center text-[0.8rem] text-[#8a8070]",
                children: t("login.askAgent")
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 218,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginForm.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
function UserIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginForm.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
function LockIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "11",
                width: "14",
                height: "10",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 11V8a4 4 0 0 1 8 0v3"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginForm.tsx",
        lineNumber: 237,
        columnNumber: 5
    }, this);
}
function EyeIcon({ open }) {
    if (open) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            "aria-hidden": true,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginForm.tsx",
                    lineNumber: 248,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "2.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/auth/LoginForm.tsx",
                    lineNumber: 249,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/auth/LoginForm.tsx",
            lineNumber: 247,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 4l16 16"
            }, void 0, false, {
                fileName: "[project]/src/components/auth/LoginForm.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/auth/LoginForm.tsx",
        lineNumber: 254,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/login/LoginView.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LoginView",
    ()=>LoginView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$GuestOnly$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/GuestOnly.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/SiteHeader.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$LoginHero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/LoginHero.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/auth/LoginForm.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useT.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function LoginView() {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useT$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useT"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$GuestOnly$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GuestOnly"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative min-h-screen overflow-hidden text-[#f5efe0]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-hidden": true,
                    className: "absolute inset-0 bg-[#0a0a0a]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/brand/login-bg-white-gold.jpg",
                            alt: "",
                            className: "h-full w-full object-cover opacity-[0.18] brightness-[0.55] contrast-125 saturate-75"
                        }, void 0, false, {
                            fileName: "[project]/src/app/login/LoginView.tsx",
                            lineNumber: 17,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-[radial-gradient(ellipse_at_78%_40%,rgba(212,175,55,0.16),transparent_50%),linear-gradient(180deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.88)_55%,rgba(0,0,0,0.94)_100%)]"
                        }, void 0, false, {
                            fileName: "[project]/src/app/login/LoginView.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/login/LoginView.tsx",
                    lineNumber: 15,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative z-10 flex min-h-screen flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$SiteHeader$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SiteHeader"], {
                            tone: "dark"
                        }, void 0, false, {
                            fileName: "[project]/src/app/login/LoginView.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                            className: "mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center gap-12 px-6 py-8 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$LoginHero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LoginHero"], {}, void 0, false, {
                                    fileName: "[project]/src/app/login/LoginView.tsx",
                                    lineNumber: 29,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex w-full shrink-0 justify-center lg:w-[460px] lg:justify-end",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LoginForm"], {}, void 0, false, {
                                        fileName: "[project]/src/app/login/LoginView.tsx",
                                        lineNumber: 31,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/login/LoginView.tsx",
                                    lineNumber: 30,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/login/LoginView.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                            className: "relative z-10 px-5 pb-5 pt-2 md:px-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto flex max-w-[1400px] flex-col items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex w-full items-center gap-3 text-[#d4af37]/75",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/70 to-[#d4af37]/40"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/login/LoginView.tsx",
                                                lineNumber: 38,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[0.45rem]",
                                                children: "◆"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/login/LoginView.tsx",
                                                lineNumber: 39,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-px w-16 bg-[#d4af37]/50 md:w-28"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/login/LoginView.tsx",
                                                lineNumber: 40,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[0.45rem]",
                                                children: "◆"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/login/LoginView.tsx",
                                                lineNumber: 41,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/70 to-[#d4af37]/40"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/login/LoginView.tsx",
                                                lineNumber: 42,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/login/LoginView.tsx",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-center text-[0.68rem] tracking-wide text-[#9a8a68]",
                                        children: t("login.footer")
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/login/LoginView.tsx",
                                        lineNumber: 44,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/login/LoginView.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/login/LoginView.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/login/LoginView.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/login/LoginView.tsx",
            lineNumber: 14,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/login/LoginView.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d112167a._.js.map