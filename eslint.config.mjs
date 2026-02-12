// eslint.config.js
import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";
import importPlugin from "eslint-plugin-import";


export default defineConfig([
  js.configs.recommended,
  {
    plugins: {
      react: reactPlugin,
      import: importPlugin,
    },
    rules: {
      semi: ["warn", "always"],           // تحذير إذا نسيت الفاصلة المنقوطة
      "no-undef": "error",                // يحذر عند استخدام أي متغير/مكوّن غير معرف
      "react/jsx-uses-react": "error",    // يحمي React من عدم استخدامه
      "react/jsx-uses-vars": "error",     // يحمي متغيرات JSX
      "import/no-unresolved": "error",    // يحذر عند استيراد مسار غير موجود
      "import/no-unused-modules": [1, { unusedExports: true }], // <--- Add this line

    },
    settings: {
      react: {
        version: "detect",                // يكتشف إصدار React تلقائيًا
      },
    },
  },
]);

// // eslint.config.js

// import { defineConfig } from "eslint/config";
// import js from "@eslint/js";

// export default defineConfig([
// 	js.configs.recommended,
// 	{
// 		rules: {
// 			semi: ["warn", "always"],
// 		},
// 		// ...other config
// 	},
// ]);
