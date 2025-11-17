import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/App.tsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=a6f792ab"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import * as RefreshRuntime from "/@react-refresh";
const inWebWorker = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
let prevRefreshReg;
let prevRefreshSig;
if (import.meta.hot && !inWebWorker) {
  if (!window.$RefreshReg$) {
    throw new Error(
      "@vitejs/plugin-react can't detect preamble. Something is wrong."
    );
  }
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=a6f792ab"; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
import { AuthProvider } from "/src/contexts/AuthContext.tsx";
import { ThemeProvider } from "/src/contexts/ThemeContext.tsx";
import { useAuth } from "/src/contexts/AuthContext.tsx";
import { AuthScreen } from "/src/components/AuthScreen.tsx";
import { Studio } from "/src/components/Studio.tsx";
import { AdminPanel } from "/src/components/AdminPanel.tsx";
const AppContent = () => {
  _s();
  const { user, loading, isAdmin } = useAuth();
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "a" && isAdmin) {
        e.preventDefault();
        setShowAdminPanel((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAdmin]);
  if (loading) {
    return /* @__PURE__ */ jsxDEV("div", { className: "h-screen flex items-center justify-center bg-gray-900", children: /* @__PURE__ */ jsxDEV("div", { className: "text-white text-xl", children: "Loading..." }, void 0, false, {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
      lineNumber: 49,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
      lineNumber: 48,
      columnNumber: 7
    }, this);
  }
  if (!user) {
    return /* @__PURE__ */ jsxDEV(AuthScreen, {}, void 0, false, {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
      lineNumber: 55,
      columnNumber: 12
    }, this);
  }
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(Studio, {}, void 0, false, {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
      lineNumber: 60,
      columnNumber: 7
    }, this),
    showAdminPanel && /* @__PURE__ */ jsxDEV(AdminPanel, {}, void 0, false, {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
      lineNumber: 61,
      columnNumber: 26
    }, this)
  ] }, void 0, true, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
    lineNumber: 59,
    columnNumber: 5
  }, this);
};
_s(AppContent, "SsmfDPmFT2fxOWeRkaDpYwpYgoY=", false, function() {
  return [useAuth];
});
_c = AppContent;
function App() {
  return /* @__PURE__ */ jsxDEV(AuthProvider, { children: /* @__PURE__ */ jsxDEV(ThemeProvider, { children: /* @__PURE__ */ jsxDEV(AppContent, {}, void 0, false, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
    lineNumber: 70,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
    lineNumber: 69,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx",
    lineNumber: 68,
    columnNumber: 5
  }, this);
}
_c2 = App;
export default App;
var _c, _c2;
$RefreshReg$(_c, "AppContent");
$RefreshReg$(_c2, "App");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("C:/Users/Apple/Documents/Github/VibeLab2/src/App.tsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBNkJRLFNBVUosVUFWSTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUE3QlIsU0FBZ0JBLFVBQVVDLGlCQUFpQjtBQUMzQyxTQUFTQyxvQkFBb0I7QUFDN0IsU0FBU0MscUJBQXFCO0FBQzlCLFNBQVNDLGVBQWU7QUFDeEIsU0FBU0Msa0JBQWtCO0FBQzNCLFNBQVNDLGNBQWM7QUFDdkIsU0FBU0Msa0JBQWtCO0FBRTNCLE1BQU1DLGFBQXVCQSxNQUFNO0FBQUFDLEtBQUE7QUFDakMsUUFBTSxFQUFFQyxNQUFNQyxTQUFTQyxRQUFRLElBQUlSLFFBQVE7QUFDM0MsUUFBTSxDQUFDUyxnQkFBZ0JDLGlCQUFpQixJQUFJZCxTQUFTLEtBQUs7QUFFMURDLFlBQVUsTUFBTTtBQUVkLFVBQU1jLGdCQUFnQkEsQ0FBQ0MsTUFBcUI7QUFFMUMsV0FBS0EsRUFBRUMsV0FBV0QsRUFBRUUsWUFBWUYsRUFBRUcsUUFBUSxPQUFPUCxTQUFTO0FBQ3hESSxVQUFFSSxlQUFlO0FBQ2pCTiwwQkFBa0IsQ0FBQU8sU0FBUSxDQUFDQSxJQUFJO0FBQUEsTUFDakM7QUFBQSxJQUNGO0FBRUFDLFdBQU9DLGlCQUFpQixXQUFXUixhQUFhO0FBQ2hELFdBQU8sTUFBTU8sT0FBT0Usb0JBQW9CLFdBQVdULGFBQWE7QUFBQSxFQUNsRSxHQUFHLENBQUNILE9BQU8sQ0FBQztBQUVaLE1BQUlELFNBQVM7QUFDWCxXQUNFLHVCQUFDLFNBQUksV0FBVSx5REFDYixpQ0FBQyxTQUFJLFdBQVUsc0JBQXFCLDBCQUFwQztBQUFBO0FBQUE7QUFBQTtBQUFBLFdBQThDLEtBRGhEO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FFQTtBQUFBLEVBRUo7QUFFQSxNQUFJLENBQUNELE1BQU07QUFDVCxXQUFPLHVCQUFDLGdCQUFEO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FBVztBQUFBLEVBQ3BCO0FBRUEsU0FDRSxtQ0FDRTtBQUFBLDJCQUFDLFlBQUQ7QUFBQTtBQUFBO0FBQUE7QUFBQSxXQUFPO0FBQUEsSUFDTkcsa0JBQWtCLHVCQUFDLGdCQUFEO0FBQUE7QUFBQTtBQUFBO0FBQUEsV0FBVztBQUFBLE9BRmhDO0FBQUE7QUFBQTtBQUFBO0FBQUEsU0FHQTtBQUVKO0FBQUVKLEdBcENJRCxZQUFvQjtBQUFBLFVBQ1dKLE9BQU87QUFBQTtBQUFBcUIsS0FEdENqQjtBQXNDTixTQUFTa0IsTUFBTTtBQUNiLFNBQ0UsdUJBQUMsZ0JBQ0MsaUNBQUMsaUJBQ0MsaUNBQUMsZ0JBQUQ7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQUFXLEtBRGI7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQUVBLEtBSEY7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQUlBO0FBRUo7QUFBQ0MsTUFSUUQ7QUFVVCxlQUFlQTtBQUFJLElBQUFELElBQUFFO0FBQUFDLGFBQUFILElBQUE7QUFBQUcsYUFBQUQsS0FBQSIsIm5hbWVzIjpbInVzZVN0YXRlIiwidXNlRWZmZWN0IiwiQXV0aFByb3ZpZGVyIiwiVGhlbWVQcm92aWRlciIsInVzZUF1dGgiLCJBdXRoU2NyZWVuIiwiU3R1ZGlvIiwiQWRtaW5QYW5lbCIsIkFwcENvbnRlbnQiLCJfcyIsInVzZXIiLCJsb2FkaW5nIiwiaXNBZG1pbiIsInNob3dBZG1pblBhbmVsIiwic2V0U2hvd0FkbWluUGFuZWwiLCJoYW5kbGVLZXlEb3duIiwiZSIsImN0cmxLZXkiLCJtZXRhS2V5Iiwia2V5IiwicHJldmVudERlZmF1bHQiLCJwcmV2Iiwid2luZG93IiwiYWRkRXZlbnRMaXN0ZW5lciIsInJlbW92ZUV2ZW50TGlzdGVuZXIiLCJfYyIsIkFwcCIsIl9jMiIsIiRSZWZyZXNoUmVnJCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJBcHAudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0IH0gZnJvbSAncmVhY3QnO1xyXG5pbXBvcnQgeyBBdXRoUHJvdmlkZXIgfSBmcm9tICcuL2NvbnRleHRzL0F1dGhDb250ZXh0JztcclxuaW1wb3J0IHsgVGhlbWVQcm92aWRlciB9IGZyb20gJy4vY29udGV4dHMvVGhlbWVDb250ZXh0JztcclxuaW1wb3J0IHsgdXNlQXV0aCB9IGZyb20gJy4vY29udGV4dHMvQXV0aENvbnRleHQnO1xyXG5pbXBvcnQgeyBBdXRoU2NyZWVuIH0gZnJvbSAnLi9jb21wb25lbnRzL0F1dGhTY3JlZW4nO1xyXG5pbXBvcnQgeyBTdHVkaW8gfSBmcm9tICcuL2NvbXBvbmVudHMvU3R1ZGlvJztcclxuaW1wb3J0IHsgQWRtaW5QYW5lbCB9IGZyb20gJy4vY29tcG9uZW50cy9BZG1pblBhbmVsJztcclxuXHJcbmNvbnN0IEFwcENvbnRlbnQ6IFJlYWN0LkZDID0gKCkgPT4ge1xyXG4gIGNvbnN0IHsgdXNlciwgbG9hZGluZywgaXNBZG1pbiB9ID0gdXNlQXV0aCgpO1xyXG4gIGNvbnN0IFtzaG93QWRtaW5QYW5lbCwgc2V0U2hvd0FkbWluUGFuZWxdID0gdXNlU3RhdGUoZmFsc2UpO1xyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXHJcbiAgICBjb25zdCBoYW5kbGVLZXlEb3duID0gKGU6IEtleWJvYXJkRXZlbnQpID0+IHtcclxuICAgICAgLy8gQ3RybC9DbWQgKyBBIGZvciBhZG1pbiBwYW5lbFxyXG4gICAgICBpZiAoKGUuY3RybEtleSB8fCBlLm1ldGFLZXkpICYmIGUua2V5ID09PSAnYScgJiYgaXNBZG1pbikge1xyXG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgICBzZXRTaG93QWRtaW5QYW5lbChwcmV2ID0+ICFwcmV2KTtcclxuICAgICAgfVxyXG4gICAgfTtcclxuXHJcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIGhhbmRsZUtleURvd24pO1xyXG4gICAgcmV0dXJuICgpID0+IHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgaGFuZGxlS2V5RG93bik7XHJcbiAgfSwgW2lzQWRtaW5dKTtcclxuXHJcbiAgaWYgKGxvYWRpbmcpIHtcclxuICAgIHJldHVybiAoXHJcbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaC1zY3JlZW4gZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgYmctZ3JheS05MDBcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRleHQtd2hpdGUgdGV4dC14bFwiPkxvYWRpbmcuLi48L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICApO1xyXG4gIH1cclxuXHJcbiAgaWYgKCF1c2VyKSB7XHJcbiAgICByZXR1cm4gPEF1dGhTY3JlZW4gLz47XHJcbiAgfVxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPD5cclxuICAgICAgPFN0dWRpbyAvPlxyXG4gICAgICB7c2hvd0FkbWluUGFuZWwgJiYgPEFkbWluUGFuZWwgLz59XHJcbiAgICA8Lz5cclxuICApO1xyXG59O1xyXG5cclxuZnVuY3Rpb24gQXBwKCkge1xyXG4gIHJldHVybiAoXHJcbiAgICA8QXV0aFByb3ZpZGVyPlxyXG4gICAgICA8VGhlbWVQcm92aWRlcj5cclxuICAgICAgICA8QXBwQ29udGVudCAvPlxyXG4gICAgICA8L1RoZW1lUHJvdmlkZXI+XHJcbiAgICA8L0F1dGhQcm92aWRlcj5cclxuICApO1xyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBBcHA7XHJcbiJdLCJmaWxlIjoiQzovVXNlcnMvQXBwbGUvRG9jdW1lbnRzL0dpdGh1Yi9WaWJlTGFiMi9zcmMvQXBwLnRzeCJ9