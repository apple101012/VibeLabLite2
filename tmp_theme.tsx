import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/contexts/ThemeContext.tsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=a6f792ab"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/ThemeContext.tsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$(), _s2 = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=a6f792ab"; const createContext = __vite__cjsImport3_react["createContext"]; const useContext = __vite__cjsImport3_react["useContext"]; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
import { themes } from "/src/lib/themes.ts";
import { supabase } from "/src/lib/supabase.ts";
const ThemeContext = createContext(void 0);
export const useTheme = () => {
  _s();
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
_s(useTheme, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
export const ThemeProvider = ({ children }) => {
  _s2();
  const [themeName, setThemeName] = useState("vibrant-modern");
  const [user, setUser] = useState(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user: user2 } }) => {
      setUser(user2);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (user) {
      supabase.from("user_preferences").select("theme").eq("user_id", user.id).single().then(({ data }) => {
        if (data?.theme) {
          setThemeName(data.theme);
        }
      });
    }
  }, [user]);
  const setTheme = async (name) => {
    setThemeName(name);
    if (user) {
      await supabase.from("user_preferences").upsert({
        user_id: user.id,
        theme: name,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  };
  const theme = themes[themeName];
  return /* @__PURE__ */ jsxDEV(ThemeContext.Provider, { value: { theme, themeName, setTheme }, children }, void 0, false, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/ThemeContext.tsx",
    lineNumber: 98,
    columnNumber: 5
  }, this);
};
_s2(ThemeProvider, "6eJxBrAFzy0rQJ2pMx/YrGp5JuA=");
_c = ThemeProvider;
var _c;
$RefreshReg$(_c, "ThemeProvider");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/ThemeContext.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/ThemeContext.tsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBOEVJOzs7Ozs7Ozs7Ozs7Ozs7OztBQTlFSixTQUFnQkEsZUFBZUMsWUFBWUMsVUFBVUMsaUJBQTRCO0FBRWpGLFNBQVNDLGNBQWM7QUFDdkIsU0FBU0MsZ0JBQWdCO0FBU3pCLE1BQU1DLGVBQWVOLGNBQTZDTyxNQUFTO0FBRXBFLGFBQU1DLFdBQVdBLE1BQU07QUFBQUMsS0FBQTtBQUM1QixRQUFNQyxVQUFVVCxXQUFXSyxZQUFZO0FBQ3ZDLE1BQUksQ0FBQ0ksU0FBUztBQUNaLFVBQU0sSUFBSUMsTUFBTSw0Q0FBNEM7QUFBQSxFQUM5RDtBQUNBLFNBQU9EO0FBQ1Q7QUFBRUQsR0FOV0QsVUFBUTtBQVlkLGFBQU1JLGdCQUE4Q0EsQ0FBQyxFQUFFQyxTQUFTLE1BQU07QUFBQUMsTUFBQTtBQUMzRSxRQUFNLENBQUNDLFdBQVdDLFlBQVksSUFBSWQsU0FBb0IsZ0JBQWdCO0FBQ3RFLFFBQU0sQ0FBQ2UsTUFBTUMsT0FBTyxJQUFJaEIsU0FBc0IsSUFBSTtBQUVsREMsWUFBVSxNQUFNO0FBRWRFLGFBQVNjLEtBQUtDLFFBQVEsRUFBRUMsS0FBSyxDQUFDLEVBQUVDLE1BQU0sRUFBRUwsWUFBSyxFQUFFLE1BQU07QUFDbkRDLGNBQVFELEtBQUk7QUFBQSxJQUNkLENBQUM7QUFHRCxVQUFNLEVBQUVLLE1BQU0sRUFBRUMsYUFBYSxFQUFFLElBQUlsQixTQUFTYyxLQUFLSyxrQkFBa0IsQ0FBQ0MsUUFBUUMsWUFBWTtBQUN0RlIsY0FBUVEsU0FBU1QsUUFBUSxJQUFJO0FBQUEsSUFDL0IsQ0FBQztBQUVELFdBQU8sTUFBTU0sYUFBYUksWUFBWTtBQUFBLEVBQ3hDLEdBQUcsRUFBRTtBQUVMeEIsWUFBVSxNQUFNO0FBQ2QsUUFBSWMsTUFBTTtBQUVSWixlQUNHdUIsS0FBSyxrQkFBa0IsRUFDdkJDLE9BQU8sT0FBTyxFQUNkQyxHQUFHLFdBQVdiLEtBQUtjLEVBQUUsRUFDckJDLE9BQU8sRUFDUFgsS0FBSyxDQUFDLEVBQUVDLEtBQUssTUFBTTtBQUNsQixZQUFJQSxNQUFNVyxPQUFPO0FBQ2ZqQix1QkFBYU0sS0FBS1csS0FBa0I7QUFBQSxRQUN0QztBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0w7QUFBQSxFQUNGLEdBQUcsQ0FBQ2hCLElBQUksQ0FBQztBQUVULFFBQU1pQixXQUFXLE9BQU9DLFNBQW9CO0FBQzFDbkIsaUJBQWFtQixJQUFJO0FBRWpCLFFBQUlsQixNQUFNO0FBRVIsWUFBTVosU0FDSHVCLEtBQUssa0JBQWtCLEVBQ3ZCUSxPQUFPO0FBQUEsUUFDTkMsU0FBU3BCLEtBQUtjO0FBQUFBLFFBQ2RFLE9BQU9FO0FBQUFBLFFBQ1BHLGFBQVksb0JBQUlDLEtBQUssR0FBRUMsWUFBWTtBQUFBLE1BQ3JDLENBQUM7QUFBQSxJQUNMO0FBQUEsRUFDRjtBQUVBLFFBQU1QLFFBQVE3QixPQUFPVyxTQUFTO0FBRTlCLFNBQ0UsdUJBQUMsYUFBYSxVQUFiLEVBQXNCLE9BQU8sRUFBRWtCLE9BQU9sQixXQUFXbUIsU0FBUyxHQUN4RHJCLFlBREg7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQUVBO0FBRUo7QUFBRUMsSUF4RFdGLGVBQTJDO0FBQUE2QixLQUEzQzdCO0FBQTJDLElBQUE2QjtBQUFBQyxhQUFBRCxJQUFBIiwibmFtZXMiOlsiY3JlYXRlQ29udGV4dCIsInVzZUNvbnRleHQiLCJ1c2VTdGF0ZSIsInVzZUVmZmVjdCIsInRoZW1lcyIsInN1cGFiYXNlIiwiVGhlbWVDb250ZXh0IiwidW5kZWZpbmVkIiwidXNlVGhlbWUiLCJfcyIsImNvbnRleHQiLCJFcnJvciIsIlRoZW1lUHJvdmlkZXIiLCJjaGlsZHJlbiIsIl9zMiIsInRoZW1lTmFtZSIsInNldFRoZW1lTmFtZSIsInVzZXIiLCJzZXRVc2VyIiwiYXV0aCIsImdldFVzZXIiLCJ0aGVuIiwiZGF0YSIsInN1YnNjcmlwdGlvbiIsIm9uQXV0aFN0YXRlQ2hhbmdlIiwiX2V2ZW50Iiwic2Vzc2lvbiIsInVuc3Vic2NyaWJlIiwiZnJvbSIsInNlbGVjdCIsImVxIiwiaWQiLCJzaW5nbGUiLCJ0aGVtZSIsInNldFRoZW1lIiwibmFtZSIsInVwc2VydCIsInVzZXJfaWQiLCJ1cGRhdGVkX2F0IiwiRGF0ZSIsInRvSVNPU3RyaW5nIiwiX2MiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiVGhlbWVDb250ZXh0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgY3JlYXRlQ29udGV4dCwgdXNlQ29udGV4dCwgdXNlU3RhdGUsIHVzZUVmZmVjdCwgUmVhY3ROb2RlIH0gZnJvbSAncmVhY3QnO1xyXG5pbXBvcnQgeyBUaGVtZSwgVGhlbWVOYW1lIH0gZnJvbSAnLi4vdHlwZXMnO1xyXG5pbXBvcnQgeyB0aGVtZXMgfSBmcm9tICcuLi9saWIvdGhlbWVzJztcclxuaW1wb3J0IHsgc3VwYWJhc2UgfSBmcm9tICcuLi9saWIvc3VwYWJhc2UnO1xyXG5pbXBvcnQgeyBVc2VyIH0gZnJvbSAnQHN1cGFiYXNlL3N1cGFiYXNlLWpzJztcclxuXHJcbmludGVyZmFjZSBUaGVtZUNvbnRleHRWYWx1ZSB7XHJcbiAgdGhlbWU6IFRoZW1lO1xyXG4gIHRoZW1lTmFtZTogVGhlbWVOYW1lO1xyXG4gIHNldFRoZW1lOiAobmFtZTogVGhlbWVOYW1lKSA9PiB2b2lkO1xyXG59XHJcblxyXG5jb25zdCBUaGVtZUNvbnRleHQgPSBjcmVhdGVDb250ZXh0PFRoZW1lQ29udGV4dFZhbHVlIHwgdW5kZWZpbmVkPih1bmRlZmluZWQpO1xyXG5cclxuZXhwb3J0IGNvbnN0IHVzZVRoZW1lID0gKCkgPT4ge1xyXG4gIGNvbnN0IGNvbnRleHQgPSB1c2VDb250ZXh0KFRoZW1lQ29udGV4dCk7XHJcbiAgaWYgKCFjb250ZXh0KSB7XHJcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ3VzZVRoZW1lIG11c3QgYmUgdXNlZCB3aXRoaW4gVGhlbWVQcm92aWRlcicpO1xyXG4gIH1cclxuICByZXR1cm4gY29udGV4dDtcclxufTtcclxuXHJcbmludGVyZmFjZSBUaGVtZVByb3ZpZGVyUHJvcHMge1xyXG4gIGNoaWxkcmVuOiBSZWFjdE5vZGU7XHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBUaGVtZVByb3ZpZGVyOiBSZWFjdC5GQzxUaGVtZVByb3ZpZGVyUHJvcHM+ID0gKHsgY2hpbGRyZW4gfSkgPT4ge1xyXG4gIGNvbnN0IFt0aGVtZU5hbWUsIHNldFRoZW1lTmFtZV0gPSB1c2VTdGF0ZTxUaGVtZU5hbWU+KCd2aWJyYW50LW1vZGVybicpO1xyXG4gIGNvbnN0IFt1c2VyLCBzZXRVc2VyXSA9IHVzZVN0YXRlPFVzZXIgfCBudWxsPihudWxsKTtcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIC8vIEdldCBjdXJyZW50IHVzZXJcclxuICAgIHN1cGFiYXNlLmF1dGguZ2V0VXNlcigpLnRoZW4oKHsgZGF0YTogeyB1c2VyIH0gfSkgPT4ge1xyXG4gICAgICBzZXRVc2VyKHVzZXIpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gU3Vic2NyaWJlIHRvIGF1dGggY2hhbmdlc1xyXG4gICAgY29uc3QgeyBkYXRhOiB7IHN1YnNjcmlwdGlvbiB9IH0gPSBzdXBhYmFzZS5hdXRoLm9uQXV0aFN0YXRlQ2hhbmdlKChfZXZlbnQsIHNlc3Npb24pID0+IHtcclxuICAgICAgc2V0VXNlcihzZXNzaW9uPy51c2VyID8/IG51bGwpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgcmV0dXJuICgpID0+IHN1YnNjcmlwdGlvbi51bnN1YnNjcmliZSgpO1xyXG4gIH0sIFtdKTtcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmICh1c2VyKSB7XHJcbiAgICAgIC8vIExvYWQgdXNlciB0aGVtZSBwcmVmZXJlbmNlXHJcbiAgICAgIHN1cGFiYXNlXHJcbiAgICAgICAgLmZyb20oJ3VzZXJfcHJlZmVyZW5jZXMnKVxyXG4gICAgICAgIC5zZWxlY3QoJ3RoZW1lJylcclxuICAgICAgICAuZXEoJ3VzZXJfaWQnLCB1c2VyLmlkKVxyXG4gICAgICAgIC5zaW5nbGUoKVxyXG4gICAgICAgIC50aGVuKCh7IGRhdGEgfSkgPT4ge1xyXG4gICAgICAgICAgaWYgKGRhdGE/LnRoZW1lKSB7XHJcbiAgICAgICAgICAgIHNldFRoZW1lTmFtZShkYXRhLnRoZW1lIGFzIFRoZW1lTmFtZSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfSwgW3VzZXJdKTtcclxuXHJcbiAgY29uc3Qgc2V0VGhlbWUgPSBhc3luYyAobmFtZTogVGhlbWVOYW1lKSA9PiB7XHJcbiAgICBzZXRUaGVtZU5hbWUobmFtZSk7XHJcbiAgICBcclxuICAgIGlmICh1c2VyKSB7XHJcbiAgICAgIC8vIFNhdmUgdG8gZGF0YWJhc2VcclxuICAgICAgYXdhaXQgc3VwYWJhc2VcclxuICAgICAgICAuZnJvbSgndXNlcl9wcmVmZXJlbmNlcycpXHJcbiAgICAgICAgLnVwc2VydCh7XHJcbiAgICAgICAgICB1c2VyX2lkOiB1c2VyLmlkLFxyXG4gICAgICAgICAgdGhlbWU6IG5hbWUsXHJcbiAgICAgICAgICB1cGRhdGVkX2F0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgdGhlbWUgPSB0aGVtZXNbdGhlbWVOYW1lXTtcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxUaGVtZUNvbnRleHQuUHJvdmlkZXIgdmFsdWU9e3sgdGhlbWUsIHRoZW1lTmFtZSwgc2V0VGhlbWUgfX0+XHJcbiAgICAgIHtjaGlsZHJlbn1cclxuICAgIDwvVGhlbWVDb250ZXh0LlByb3ZpZGVyPlxyXG4gICk7XHJcbn07XHJcbiJdLCJmaWxlIjoiQzovVXNlcnMvQXBwbGUvRG9jdW1lbnRzL0dpdGh1Yi9WaWJlTGFiMi9zcmMvY29udGV4dHMvVGhlbWVDb250ZXh0LnRzeCJ9