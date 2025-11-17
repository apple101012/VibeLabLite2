import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/contexts/AuthContext.tsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=a6f792ab"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/AuthContext.tsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$(), _s2 = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=a6f792ab"; const createContext = __vite__cjsImport3_react["createContext"]; const useContext = __vite__cjsImport3_react["useContext"]; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
import { supabase, ADMIN_EMAIL, debug } from "/src/lib/supabase.ts";
const AuthContext = createContext(void 0);
export const useAuth = () => {
  _s();
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
_s(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
export const AuthProvider = ({ children }) => {
  _s2();
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actingAsUserId, setActingAsUserId] = useState(null);
  const isAdmin = user?.email === ADMIN_EMAIL;
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: session2 } }) => {
      setSession(session2);
      setUser(session2?.user ?? null);
      setLoading(false);
      const stored = localStorage.getItem("acting_as_user_id");
      if (stored && session2?.user?.email === ADMIN_EMAIL) {
        setActingAsUserId(stored);
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session2) => {
      setSession(session2);
      setUser(session2?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);
  const signIn = async (email, password) => {
    debug.log("Auth", { action: "signIn", email });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      debug.error("Auth", error);
      throw error;
    }
  };
  const signUp = async (email, password) => {
    debug.log("Auth", { action: "signUp", email });
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      debug.error("Auth", error);
      throw error;
    }
  };
  const signOut = async () => {
    debug.log("Auth", { action: "signOut" });
    setActingAsUserId(null);
    localStorage.removeItem("acting_as_user_id");
    const { error } = await supabase.auth.signOut();
    if (error) {
      debug.error("Auth", error);
      throw error;
    }
  };
  const emulateUser = (userId) => {
    if (!isAdmin) {
      throw new Error("Only admin can emulate users");
    }
    debug.log("Auth", { action: "emulateUser", userId });
    setActingAsUserId(userId);
    localStorage.setItem("acting_as_user_id", userId);
  };
  const stopEmulation = () => {
    debug.log("Auth", { action: "stopEmulation" });
    setActingAsUserId(null);
    localStorage.removeItem("acting_as_user_id");
  };
  return /* @__PURE__ */ jsxDEV(AuthContext.Provider, { value: {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    isAdmin,
    actingAsUserId,
    emulateUser,
    stopEmulation
  }, children }, void 0, false, {
    fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/AuthContext.tsx",
    lineNumber: 128,
    columnNumber: 5
  }, this);
};
_s2(AuthProvider, "73XCnbZDKLK8yyHKtrqUk5ly1lQ=");
_c = AuthProvider;
var _c;
$RefreshReg$(_c, "AuthProvider");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/AuthContext.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("C:/Users/Apple/Documents/Github/VibeLab2/src/contexts/AuthContext.tsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJtYXBwaW5ncyI6IkFBNEdJOzs7Ozs7Ozs7Ozs7Ozs7OztBQTVHSixTQUFnQkEsZUFBZUMsWUFBWUMsVUFBVUMsaUJBQTRCO0FBRWpGLFNBQVNDLFVBQVVDLGFBQWFDLGFBQWE7QUFlN0MsTUFBTUMsY0FBY1AsY0FBNENRLE1BQVM7QUFFbEUsYUFBTUMsVUFBVUEsTUFBTTtBQUFBQyxLQUFBO0FBQzNCLFFBQU1DLFVBQVVWLFdBQVdNLFdBQVc7QUFDdEMsTUFBSSxDQUFDSSxTQUFTO0FBQ1osVUFBTSxJQUFJQyxNQUFNLDBDQUEwQztBQUFBLEVBQzVEO0FBQ0EsU0FBT0Q7QUFDVDtBQUFFRCxHQU5XRCxTQUFPO0FBWWIsYUFBTUksZUFBNENBLENBQUMsRUFBRUMsU0FBUyxNQUFNO0FBQUFDLE1BQUE7QUFDekUsUUFBTSxDQUFDQyxNQUFNQyxPQUFPLElBQUlmLFNBQXNCLElBQUk7QUFDbEQsUUFBTSxDQUFDZ0IsU0FBU0MsVUFBVSxJQUFJakIsU0FBeUIsSUFBSTtBQUMzRCxRQUFNLENBQUNrQixTQUFTQyxVQUFVLElBQUluQixTQUFTLElBQUk7QUFDM0MsUUFBTSxDQUFDb0IsZ0JBQWdCQyxpQkFBaUIsSUFBSXJCLFNBQXdCLElBQUk7QUFFeEUsUUFBTXNCLFVBQVVSLE1BQU1TLFVBQVVwQjtBQUVoQ0YsWUFBVSxNQUFNO0FBRWRDLGFBQVNzQixLQUFLQyxXQUFXLEVBQUVDLEtBQUssQ0FBQyxFQUFFQyxNQUFNLEVBQUVYLGtCQUFRLEVBQUUsTUFBTTtBQUN6REMsaUJBQVdELFFBQU87QUFDbEJELGNBQVFDLFVBQVNGLFFBQVEsSUFBSTtBQUM3QkssaUJBQVcsS0FBSztBQUdoQixZQUFNUyxTQUFTQyxhQUFhQyxRQUFRLG1CQUFtQjtBQUN2RCxVQUFJRixVQUFVWixVQUFTRixNQUFNUyxVQUFVcEIsYUFBYTtBQUNsRGtCLDBCQUFrQk8sTUFBTTtBQUFBLE1BQzFCO0FBQUEsSUFDRixDQUFDO0FBR0QsVUFBTSxFQUFFRCxNQUFNLEVBQUVJLGFBQWEsRUFBRSxJQUFJN0IsU0FBU3NCLEtBQUtRLGtCQUFrQixDQUFDQyxRQUFRakIsYUFBWTtBQUN0RkMsaUJBQVdELFFBQU87QUFDbEJELGNBQVFDLFVBQVNGLFFBQVEsSUFBSTtBQUM3QkssaUJBQVcsS0FBSztBQUFBLElBQ2xCLENBQUM7QUFFRCxXQUFPLE1BQU1ZLGFBQWFHLFlBQVk7QUFBQSxFQUN4QyxHQUFHLEVBQUU7QUFFTCxRQUFNQyxTQUFTLE9BQU9aLE9BQWVhLGFBQXFCO0FBQ3hEaEMsVUFBTWlDLElBQUksUUFBUSxFQUFFQyxRQUFRLFVBQVVmLE1BQU0sQ0FBQztBQUM3QyxVQUFNLEVBQUVnQixNQUFNLElBQUksTUFBTXJDLFNBQVNzQixLQUFLZ0IsbUJBQW1CLEVBQUVqQixPQUFPYSxTQUFTLENBQUM7QUFDNUUsUUFBSUcsT0FBTztBQUNUbkMsWUFBTW1DLE1BQU0sUUFBUUEsS0FBSztBQUN6QixZQUFNQTtBQUFBQSxJQUNSO0FBQUEsRUFDRjtBQUVBLFFBQU1FLFNBQVMsT0FBT2xCLE9BQWVhLGFBQXFCO0FBQ3hEaEMsVUFBTWlDLElBQUksUUFBUSxFQUFFQyxRQUFRLFVBQVVmLE1BQU0sQ0FBQztBQUM3QyxVQUFNLEVBQUVnQixNQUFNLElBQUksTUFBTXJDLFNBQVNzQixLQUFLaUIsT0FBTyxFQUFFbEIsT0FBT2EsU0FBUyxDQUFDO0FBQ2hFLFFBQUlHLE9BQU87QUFDVG5DLFlBQU1tQyxNQUFNLFFBQVFBLEtBQUs7QUFDekIsWUFBTUE7QUFBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFFQSxRQUFNRyxVQUFVLFlBQVk7QUFDMUJ0QyxVQUFNaUMsSUFBSSxRQUFRLEVBQUVDLFFBQVEsVUFBVSxDQUFDO0FBQ3ZDakIsc0JBQWtCLElBQUk7QUFDdEJRLGlCQUFhYyxXQUFXLG1CQUFtQjtBQUMzQyxVQUFNLEVBQUVKLE1BQU0sSUFBSSxNQUFNckMsU0FBU3NCLEtBQUtrQixRQUFRO0FBQzlDLFFBQUlILE9BQU87QUFDVG5DLFlBQU1tQyxNQUFNLFFBQVFBLEtBQUs7QUFDekIsWUFBTUE7QUFBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFFQSxRQUFNSyxjQUFjQSxDQUFDQyxXQUFtQjtBQUN0QyxRQUFJLENBQUN2QixTQUFTO0FBQ1osWUFBTSxJQUFJWixNQUFNLDhCQUE4QjtBQUFBLElBQ2hEO0FBQ0FOLFVBQU1pQyxJQUFJLFFBQVEsRUFBRUMsUUFBUSxlQUFlTyxPQUFPLENBQUM7QUFDbkR4QixzQkFBa0J3QixNQUFNO0FBQ3hCaEIsaUJBQWFpQixRQUFRLHFCQUFxQkQsTUFBTTtBQUFBLEVBQ2xEO0FBRUEsUUFBTUUsZ0JBQWdCQSxNQUFNO0FBQzFCM0MsVUFBTWlDLElBQUksUUFBUSxFQUFFQyxRQUFRLGdCQUFnQixDQUFDO0FBQzdDakIsc0JBQWtCLElBQUk7QUFDdEJRLGlCQUFhYyxXQUFXLG1CQUFtQjtBQUFBLEVBQzdDO0FBRUEsU0FDRSx1QkFBQyxZQUFZLFVBQVosRUFBcUIsT0FBTztBQUFBLElBQzNCN0I7QUFBQUEsSUFDQUU7QUFBQUEsSUFDQUU7QUFBQUEsSUFDQWlCO0FBQUFBLElBQ0FNO0FBQUFBLElBQ0FDO0FBQUFBLElBQ0FwQjtBQUFBQSxJQUNBRjtBQUFBQSxJQUNBd0I7QUFBQUEsSUFDQUc7QUFBQUEsRUFDRixHQUNHbkMsWUFaSDtBQUFBO0FBQUE7QUFBQTtBQUFBLFNBYUE7QUFFSjtBQUFFQyxJQTVGV0YsY0FBeUM7QUFBQXFDLEtBQXpDckM7QUFBeUMsSUFBQXFDO0FBQUFDLGFBQUFELElBQUEiLCJuYW1lcyI6WyJjcmVhdGVDb250ZXh0IiwidXNlQ29udGV4dCIsInVzZVN0YXRlIiwidXNlRWZmZWN0Iiwic3VwYWJhc2UiLCJBRE1JTl9FTUFJTCIsImRlYnVnIiwiQXV0aENvbnRleHQiLCJ1bmRlZmluZWQiLCJ1c2VBdXRoIiwiX3MiLCJjb250ZXh0IiwiRXJyb3IiLCJBdXRoUHJvdmlkZXIiLCJjaGlsZHJlbiIsIl9zMiIsInVzZXIiLCJzZXRVc2VyIiwic2Vzc2lvbiIsInNldFNlc3Npb24iLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsImFjdGluZ0FzVXNlcklkIiwic2V0QWN0aW5nQXNVc2VySWQiLCJpc0FkbWluIiwiZW1haWwiLCJhdXRoIiwiZ2V0U2Vzc2lvbiIsInRoZW4iLCJkYXRhIiwic3RvcmVkIiwibG9jYWxTdG9yYWdlIiwiZ2V0SXRlbSIsInN1YnNjcmlwdGlvbiIsIm9uQXV0aFN0YXRlQ2hhbmdlIiwiX2V2ZW50IiwidW5zdWJzY3JpYmUiLCJzaWduSW4iLCJwYXNzd29yZCIsImxvZyIsImFjdGlvbiIsImVycm9yIiwic2lnbkluV2l0aFBhc3N3b3JkIiwic2lnblVwIiwic2lnbk91dCIsInJlbW92ZUl0ZW0iLCJlbXVsYXRlVXNlciIsInVzZXJJZCIsInNldEl0ZW0iLCJzdG9wRW11bGF0aW9uIiwiX2MiLCIkUmVmcmVzaFJlZyQiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZXMiOlsiQXV0aENvbnRleHQudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyBjcmVhdGVDb250ZXh0LCB1c2VDb250ZXh0LCB1c2VTdGF0ZSwgdXNlRWZmZWN0LCBSZWFjdE5vZGUgfSBmcm9tICdyZWFjdCc7XHJcbmltcG9ydCB7IFVzZXIsIFNlc3Npb24gfSBmcm9tICdAc3VwYWJhc2Uvc3VwYWJhc2UtanMnO1xyXG5pbXBvcnQgeyBzdXBhYmFzZSwgQURNSU5fRU1BSUwsIGRlYnVnIH0gZnJvbSAnLi4vbGliL3N1cGFiYXNlJztcclxuXHJcbmludGVyZmFjZSBBdXRoQ29udGV4dFZhbHVlIHtcclxuICB1c2VyOiBVc2VyIHwgbnVsbDtcclxuICBzZXNzaW9uOiBTZXNzaW9uIHwgbnVsbDtcclxuICBsb2FkaW5nOiBib29sZWFuO1xyXG4gIHNpZ25JbjogKGVtYWlsOiBzdHJpbmcsIHBhc3N3b3JkOiBzdHJpbmcpID0+IFByb21pc2U8dm9pZD47XHJcbiAgc2lnblVwOiAoZW1haWw6IHN0cmluZywgcGFzc3dvcmQ6IHN0cmluZykgPT4gUHJvbWlzZTx2b2lkPjtcclxuICBzaWduT3V0OiAoKSA9PiBQcm9taXNlPHZvaWQ+O1xyXG4gIGlzQWRtaW46IGJvb2xlYW47XHJcbiAgYWN0aW5nQXNVc2VySWQ6IHN0cmluZyB8IG51bGw7XHJcbiAgZW11bGF0ZVVzZXI6ICh1c2VySWQ6IHN0cmluZykgPT4gdm9pZDtcclxuICBzdG9wRW11bGF0aW9uOiAoKSA9PiB2b2lkO1xyXG59XHJcblxyXG5jb25zdCBBdXRoQ29udGV4dCA9IGNyZWF0ZUNvbnRleHQ8QXV0aENvbnRleHRWYWx1ZSB8IHVuZGVmaW5lZD4odW5kZWZpbmVkKTtcclxuXHJcbmV4cG9ydCBjb25zdCB1c2VBdXRoID0gKCkgPT4ge1xyXG4gIGNvbnN0IGNvbnRleHQgPSB1c2VDb250ZXh0KEF1dGhDb250ZXh0KTtcclxuICBpZiAoIWNvbnRleHQpIHtcclxuICAgIHRocm93IG5ldyBFcnJvcigndXNlQXV0aCBtdXN0IGJlIHVzZWQgd2l0aGluIEF1dGhQcm92aWRlcicpO1xyXG4gIH1cclxuICByZXR1cm4gY29udGV4dDtcclxufTtcclxuXHJcbmludGVyZmFjZSBBdXRoUHJvdmlkZXJQcm9wcyB7XHJcbiAgY2hpbGRyZW46IFJlYWN0Tm9kZTtcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IEF1dGhQcm92aWRlcjogUmVhY3QuRkM8QXV0aFByb3ZpZGVyUHJvcHM+ID0gKHsgY2hpbGRyZW4gfSkgPT4ge1xyXG4gIGNvbnN0IFt1c2VyLCBzZXRVc2VyXSA9IHVzZVN0YXRlPFVzZXIgfCBudWxsPihudWxsKTtcclxuICBjb25zdCBbc2Vzc2lvbiwgc2V0U2Vzc2lvbl0gPSB1c2VTdGF0ZTxTZXNzaW9uIHwgbnVsbD4obnVsbCk7XHJcbiAgY29uc3QgW2xvYWRpbmcsIHNldExvYWRpbmddID0gdXNlU3RhdGUodHJ1ZSk7XHJcbiAgY29uc3QgW2FjdGluZ0FzVXNlcklkLCBzZXRBY3RpbmdBc1VzZXJJZF0gPSB1c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKTtcclxuXHJcbiAgY29uc3QgaXNBZG1pbiA9IHVzZXI/LmVtYWlsID09PSBBRE1JTl9FTUFJTDtcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIC8vIEdldCBpbml0aWFsIHNlc3Npb25cclxuICAgIHN1cGFiYXNlLmF1dGguZ2V0U2Vzc2lvbigpLnRoZW4oKHsgZGF0YTogeyBzZXNzaW9uIH0gfSkgPT4ge1xyXG4gICAgICBzZXRTZXNzaW9uKHNlc3Npb24pO1xyXG4gICAgICBzZXRVc2VyKHNlc3Npb24/LnVzZXIgPz8gbnVsbCk7XHJcbiAgICAgIHNldExvYWRpbmcoZmFsc2UpO1xyXG4gICAgICBcclxuICAgICAgLy8gQ2hlY2sgZm9yIHN0b3JlZCBlbXVsYXRpb25cclxuICAgICAgY29uc3Qgc3RvcmVkID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2FjdGluZ19hc191c2VyX2lkJyk7XHJcbiAgICAgIGlmIChzdG9yZWQgJiYgc2Vzc2lvbj8udXNlcj8uZW1haWwgPT09IEFETUlOX0VNQUlMKSB7XHJcbiAgICAgICAgc2V0QWN0aW5nQXNVc2VySWQoc3RvcmVkKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gTGlzdGVuIGZvciBhdXRoIGNoYW5nZXNcclxuICAgIGNvbnN0IHsgZGF0YTogeyBzdWJzY3JpcHRpb24gfSB9ID0gc3VwYWJhc2UuYXV0aC5vbkF1dGhTdGF0ZUNoYW5nZSgoX2V2ZW50LCBzZXNzaW9uKSA9PiB7XHJcbiAgICAgIHNldFNlc3Npb24oc2Vzc2lvbik7XHJcbiAgICAgIHNldFVzZXIoc2Vzc2lvbj8udXNlciA/PyBudWxsKTtcclxuICAgICAgc2V0TG9hZGluZyhmYWxzZSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICByZXR1cm4gKCkgPT4gc3Vic2NyaXB0aW9uLnVuc3Vic2NyaWJlKCk7XHJcbiAgfSwgW10pO1xyXG5cclxuICBjb25zdCBzaWduSW4gPSBhc3luYyAoZW1haWw6IHN0cmluZywgcGFzc3dvcmQ6IHN0cmluZykgPT4ge1xyXG4gICAgZGVidWcubG9nKCdBdXRoJywgeyBhY3Rpb246ICdzaWduSW4nLCBlbWFpbCB9KTtcclxuICAgIGNvbnN0IHsgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmF1dGguc2lnbkluV2l0aFBhc3N3b3JkKHsgZW1haWwsIHBhc3N3b3JkIH0pO1xyXG4gICAgaWYgKGVycm9yKSB7XHJcbiAgICAgIGRlYnVnLmVycm9yKCdBdXRoJywgZXJyb3IpO1xyXG4gICAgICB0aHJvdyBlcnJvcjtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBjb25zdCBzaWduVXAgPSBhc3luYyAoZW1haWw6IHN0cmluZywgcGFzc3dvcmQ6IHN0cmluZykgPT4ge1xyXG4gICAgZGVidWcubG9nKCdBdXRoJywgeyBhY3Rpb246ICdzaWduVXAnLCBlbWFpbCB9KTtcclxuICAgIGNvbnN0IHsgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmF1dGguc2lnblVwKHsgZW1haWwsIHBhc3N3b3JkIH0pO1xyXG4gICAgaWYgKGVycm9yKSB7XHJcbiAgICAgIGRlYnVnLmVycm9yKCdBdXRoJywgZXJyb3IpO1xyXG4gICAgICB0aHJvdyBlcnJvcjtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBjb25zdCBzaWduT3V0ID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgZGVidWcubG9nKCdBdXRoJywgeyBhY3Rpb246ICdzaWduT3V0JyB9KTtcclxuICAgIHNldEFjdGluZ0FzVXNlcklkKG51bGwpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ2FjdGluZ19hc191c2VyX2lkJyk7XHJcbiAgICBjb25zdCB7IGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZS5hdXRoLnNpZ25PdXQoKTtcclxuICAgIGlmIChlcnJvcikge1xyXG4gICAgICBkZWJ1Zy5lcnJvcignQXV0aCcsIGVycm9yKTtcclxuICAgICAgdGhyb3cgZXJyb3I7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgZW11bGF0ZVVzZXIgPSAodXNlcklkOiBzdHJpbmcpID0+IHtcclxuICAgIGlmICghaXNBZG1pbikge1xyXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ09ubHkgYWRtaW4gY2FuIGVtdWxhdGUgdXNlcnMnKTtcclxuICAgIH1cclxuICAgIGRlYnVnLmxvZygnQXV0aCcsIHsgYWN0aW9uOiAnZW11bGF0ZVVzZXInLCB1c2VySWQgfSk7XHJcbiAgICBzZXRBY3RpbmdBc1VzZXJJZCh1c2VySWQpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2FjdGluZ19hc191c2VyX2lkJywgdXNlcklkKTtcclxuICB9O1xyXG5cclxuICBjb25zdCBzdG9wRW11bGF0aW9uID0gKCkgPT4ge1xyXG4gICAgZGVidWcubG9nKCdBdXRoJywgeyBhY3Rpb246ICdzdG9wRW11bGF0aW9uJyB9KTtcclxuICAgIHNldEFjdGluZ0FzVXNlcklkKG51bGwpO1xyXG4gICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ2FjdGluZ19hc191c2VyX2lkJyk7XHJcbiAgfTtcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxBdXRoQ29udGV4dC5Qcm92aWRlciB2YWx1ZT17e1xyXG4gICAgICB1c2VyLFxyXG4gICAgICBzZXNzaW9uLFxyXG4gICAgICBsb2FkaW5nLFxyXG4gICAgICBzaWduSW4sXHJcbiAgICAgIHNpZ25VcCxcclxuICAgICAgc2lnbk91dCxcclxuICAgICAgaXNBZG1pbixcclxuICAgICAgYWN0aW5nQXNVc2VySWQsXHJcbiAgICAgIGVtdWxhdGVVc2VyLFxyXG4gICAgICBzdG9wRW11bGF0aW9uLFxyXG4gICAgfX0+XHJcbiAgICAgIHtjaGlsZHJlbn1cclxuICAgIDwvQXV0aENvbnRleHQuUHJvdmlkZXI+XHJcbiAgKTtcclxufTtcclxuIl0sImZpbGUiOiJDOi9Vc2Vycy9BcHBsZS9Eb2N1bWVudHMvR2l0aHViL1ZpYmVMYWIyL3NyYy9jb250ZXh0cy9BdXRoQ29udGV4dC50c3gifQ==