import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/components/Studio.tsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=a6f792ab"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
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
  window.$RefreshReg$ = RefreshRuntime.getRefreshReg("C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx");
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=a6f792ab"; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
import { useTheme } from "/src/contexts/ThemeContext.tsx";
import { useAuth } from "/src/contexts/AuthContext.tsx";
import { Toolbar } from "/src/components/Toolbar.tsx";
import { Timeline } from "/src/components/Timeline.tsx";
import { RightPanel } from "/src/components/RightPanel.tsx";
import { audioEngine } from "/src/lib/audioEngine.ts";
import { supabase, debug } from "/src/lib/supabase.ts";
import { useKeyboardShortcuts } from "/src/hooks/useKeyboardShortcuts.ts";
import { exportProject } from "/src/lib/exportUtils.ts";
export const Studio = () => {
  _s();
  const { theme } = useTheme();
  const { user, actingAsUserId } = useAuth();
  const [tracks, setTracks] = useState([]);
  const [regions, setRegions] = useState(/* @__PURE__ */ new Map());
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedTrackId, setSelectedTrackId] = useState(null);
  const [lyrics, setLyrics] = useState("");
  const effectiveUserId = actingAsUserId || user?.id;
  useEffect(() => {
    audioEngine.initialize();
    loadProject();
    return () => {
      audioEngine.dispose();
    };
  }, [effectiveUserId]);
  const loadProject = async () => {
    if (!effectiveUserId) return;
    try {
      const { data: projects } = await supabase.from("projects").select("*").eq("user_id", effectiveUserId).order("updated_at", { ascending: false }).limit(1);
      if (projects && projects.length > 0) {
        const project = projects[0];
        setCurrentProjectId(project.id);
        setLyrics(project.lyrics || "");
        const { data: tracksData } = await supabase.from("tracks").select("*").eq("project_id", project.id);
        if (tracksData) {
          setTracks(tracksData);
          const regionsMap = /* @__PURE__ */ new Map();
          for (const track of tracksData) {
            const { data: regionsData } = await supabase.from("regions").select("*").eq("track_id", track.id);
            if (regionsData) {
              regionsMap.set(track.id, regionsData);
            }
          }
          setRegions(regionsMap);
        }
        debug.log("Studio", { action: "loadProject", projectId: project.id });
      } else {
        await createNewProject();
      }
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  const createNewProject = async () => {
    if (!effectiveUserId) return;
    try {
      const { data, error } = await supabase.from("projects").insert({
        user_id: effectiveUserId,
        name: `Project ${(/* @__PURE__ */ new Date()).toLocaleDateString()}`,
        lyrics: ""
      }).select().single();
      if (error) throw error;
      if (data) {
        setCurrentProjectId(data.id);
        debug.log("Studio", { action: "createNewProject", projectId: data.id });
      }
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  const handlePlay = () => {
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play();
      setIsPlaying(true);
    }
  };
  const handleStop = () => {
    audioEngine.stop();
    setIsPlaying(false);
    setCurrentTime(0);
  };
  const handleRecord = async () => {
    if (isRecording) {
      const blob = await audioEngine.stopRecording();
      setIsRecording(false);
      if (currentProjectId && selectedTrackId) {
        await saveRecording(blob, selectedTrackId);
      }
    } else {
      await audioEngine.startRecording();
      setIsRecording(true);
    }
  };
  const saveRecording = async (blob, trackId) => {
    if (!currentProjectId) return;
    try {
      const filename = `recording_${Date.now()}.wav`;
      const filepath = `${effectiveUserId}/${currentProjectId}/${filename}`;
      const { error: uploadError } = await supabase.storage.from("audio-files").upload(filepath, blob);
      if (uploadError) throw uploadError;
      const { error: regionError } = await supabase.from("regions").insert({
        track_id: trackId,
        file_path: filepath,
        start_time: currentTime,
        duration: 10,
        // Will be calculated from blob
        trim_start: 0,
        trim_end: 0
      });
      if (regionError) throw regionError;
      debug.log("Studio", { action: "saveRecording", filepath });
      await loadProject();
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  const handleImportBeat = async (file) => {
    if (!currentProjectId) return;
    try {
      const filepath = `${effectiveUserId}/${currentProjectId}/${file.name}`;
      const { error: uploadError } = await supabase.storage.from("audio-files").upload(filepath, file);
      if (uploadError) throw uploadError;
      const { data: trackData, error: trackError } = await supabase.from("tracks").insert({
        project_id: currentProjectId,
        type: "beat",
        file_path: filepath,
        position: 0
      }).select().single();
      if (trackError) throw trackError;
      if (trackData) {
        await supabase.from("regions").insert({
          track_id: trackData.id,
          file_path: filepath,
          start_time: 0,
          duration: 60,
          // Will be calculated
          trim_start: 0,
          trim_end: 0
        });
      }
      debug.log("Studio", { action: "importBeat", filepath });
      await loadProject();
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  const handleSaveProject = async () => {
    if (!currentProjectId) return;
    try {
      await supabase.from("projects").update({
        lyrics,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", currentProjectId);
      debug.log("Studio", { action: "saveProject", projectId: currentProjectId });
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  const handleEffectsChange = (effects) => {
    if (selectedTrackId) {
      audioEngine.applyEffects(selectedTrackId, effects);
    }
  };
  const handleExport = async () => {
    if (!currentProjectId) return;
    try {
      debug.log("Studio", { action: "export", projectId: currentProjectId });
      const { data: project } = await supabase.from("projects").select("*").eq("id", currentProjectId).single();
      const audioFiles = /* @__PURE__ */ new Map();
      const projectData = {
        project,
        tracks,
        regions: Array.from(regions.entries()),
        lyrics
      };
      const blob = await exportProject(projectData, audioFiles);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${project?.name || "project"}.vibeproject`;
      a.click();
      URL.revokeObjectURL(url);
      debug.log("Studio", { action: "exportComplete" });
    } catch (error) {
      debug.error("Studio", error);
    }
  };
  useKeyboardShortcuts({
    onPlay: handlePlay,
    onStop: handleStop,
    onRecord: handleRecord,
    onSave: handleSaveProject,
    onMoveCursorLeft: () => setCurrentTime(Math.max(0, currentTime - 1)),
    onMoveCursorRight: () => setCurrentTime(currentTime + 1)
  });
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: "h-screen flex flex-col overflow-hidden",
      style: { background: theme.colors.background },
      children: [
        /* @__PURE__ */ jsxDEV(
          Toolbar,
          {
            isPlaying,
            isRecording,
            onPlay: handlePlay,
            onStop: handleStop,
            onRecord: handleRecord,
            onImport: handleImportBeat,
            onSave: handleSaveProject,
            onExport: handleExport
          },
          void 0,
          false,
          {
            fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
            lineNumber: 321,
            columnNumber: 7
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxDEV(
            Timeline,
            {
              tracks,
              regions,
              currentTime,
              onTimeChange: setCurrentTime,
              onTrackSelect: setSelectedTrackId,
              selectedTrackId
            },
            void 0,
            false,
            {
              fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
              lineNumber: 334,
              columnNumber: 11
            },
            this
          ) }, void 0, false, {
            fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
            lineNumber: 333,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV(
            RightPanel,
            {
              lyrics,
              onLyricsChange: setLyrics,
              onEffectsChange: handleEffectsChange
            },
            void 0,
            false,
            {
              fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
              lineNumber: 344,
              columnNumber: 9
            },
            this
          )
        ] }, void 0, true, {
          fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
          lineNumber: 332,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx",
      lineNumber: 317,
      columnNumber: 5
    },
    this
  );
};
_s(Studio, "O+1t436e5ObCnZCCG449WXxKHxY=", false, function() {
  return [useTheme, useAuth, useKeyboardShortcuts];
});
_c = Studio;
var _c;
$RefreshReg$(_c, "Studio");
if (import.meta.hot && !inWebWorker) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
}
if (import.meta.hot && !inWebWorker) {
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports) return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate("C:/Users/Apple/Documents/Github/VibeLab2/src/components/Studio.tsx", currentExports, nextExports);
      if (invalidateMessage) import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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dUM7QUFBQSxhQWZ6QztBQUFBO0FBQUE7QUFBQTtBQUFBLGVBaUJBO0FBQUE7QUFBQTtBQUFBLElBaENGO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQWlDQTtBQUVKO0FBQUV2RixHQWhVV0QsUUFBZ0I7QUFBQSxVQUNUVixVQUNlQyxTQWlSakNPLG9CQUFvQjtBQUFBO0FBQUFzSCxLQW5SVHBIO0FBQWdCLElBQUFvSDtBQUFBQyxhQUFBRCxJQUFBIiwibmFtZXMiOlsidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJ1c2VUaGVtZSIsInVzZUF1dGgiLCJUb29sYmFyIiwiVGltZWxpbmUiLCJSaWdodFBhbmVsIiwiYXVkaW9FbmdpbmUiLCJzdXBhYmFzZSIsImRlYnVnIiwidXNlS2V5Ym9hcmRTaG9ydGN1dHMiLCJleHBvcnRQcm9qZWN0IiwiU3R1ZGlvIiwiX3MiLCJ0aGVtZSIsInVzZXIiLCJhY3RpbmdBc1VzZXJJZCIsInRyYWNrcyIsInNldFRyYWNrcyIsInJlZ2lvbnMiLCJzZXRSZWdpb25zIiwiTWFwIiwiY3VycmVudFByb2plY3RJZCIsInNldEN1cnJlbnRQcm9qZWN0SWQiLCJpc1BsYXlpbmciLCJzZXRJc1BsYXlpbmciLCJpc1JlY29yZGluZyIsInNldElzUmVjb3JkaW5nIiwiY3VycmVudFRpbWUiLCJzZXRDdXJyZW50VGltZSIsInNlbGVjdGVkVHJhY2tJZCIsInNldFNlbGVjdGVkVHJhY2tJZCIsImx5cmljcyIsInNldEx5cmljcyIsImVmZmVjdGl2ZVVzZXJJZCIsImlkIiwiaW5pdGlhbGl6ZSIsImxvYWRQcm9qZWN0IiwiZGlzcG9zZSIsImRhdGEiLCJwcm9qZWN0cyIsImZyb20iLCJzZWxlY3QiLCJlcSIsIm9yZGVyIiwiYXNjZW5kaW5nIiwibGltaXQiLCJsZW5ndGgiLCJwcm9qZWN0IiwidHJhY2tzRGF0YSIsInJlZ2lvbnNNYXAiLCJ0cmFjayIsInJlZ2lvbnNEYXRhIiwic2V0IiwibG9nIiwiYWN0aW9uIiwicHJvamVjdElkIiwiY3JlYXRlTmV3UHJvamVjdCIsImVycm9yIiwiaW5zZXJ0IiwidXNlcl9pZCIsIm5hbWUiLCJEYXRlIiwidG9Mb2NhbGVEYXRlU3RyaW5nIiwic2luZ2xlIiwiaGFuZGxlUGxheSIsInBhdXNlIiwicGxheSIsImhhbmRsZVN0b3AiLCJzdG9wIiwiaGFuZGxlUmVjb3JkIiwiYmxvYiIsInN0b3BSZWNvcmRpbmciLCJzYXZlUmVjb3JkaW5nIiwic3RhcnRSZWNvcmRpbmciLCJ0cmFja0lkIiwiZmlsZW5hbWUiLCJub3ciLCJmaWxlcGF0aCIsInVwbG9hZEVycm9yIiwic3RvcmFnZSIsInVwbG9hZCIsInJlZ2lvbkVycm9yIiwidHJhY2tfaWQiLCJmaWxlX3BhdGgiLCJzdGFydF90aW1lIiwiZHVyYXRpb24iLCJ0cmltX3N0YXJ0IiwidHJpbV9lbmQiLCJoYW5kbGVJbXBvcnRCZWF0IiwiZmlsZSIsInRyYWNrRGF0YSIsInRyYWNrRXJyb3IiLCJwcm9qZWN0X2lkIiwidHlwZSIsInBvc2l0aW9uIiwiaGFuZGxlU2F2ZVByb2plY3QiLCJ1cGRhdGUiLCJ1cGRhdGVkX2F0IiwidG9JU09TdHJpbmciLCJoYW5kbGVFZmZlY3RzQ2hhbmdlIiwiZWZmZWN0cyIsImFwcGx5RWZmZWN0cyIsImhhbmRsZUV4cG9ydCIsImF1ZGlvRmlsZXMiLCJwcm9qZWN0RGF0YSIsIkFycmF5IiwiZW50cmllcyIsInVybCIsIlVSTCIsImNyZWF0ZU9iamVjdFVSTCIsImEiLCJkb2N1bWVudCIsImNyZWF0ZUVsZW1lbnQiLCJocmVmIiwiZG93bmxvYWQiLCJjbGljayIsInJldm9rZU9iamVjdFVSTCIsIm9uUGxheSIsIm9uU3RvcCIsIm9uUmVjb3JkIiwib25TYXZlIiwib25Nb3ZlQ3Vyc29yTGVmdCIsIk1hdGgiLCJtYXgiLCJvbk1vdmVDdXJzb3JSaWdodCIsImJhY2tncm91bmQiLCJjb2xvcnMiLCJfYyIsIiRSZWZyZXNoUmVnJCJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlcyI6WyJTdHVkaW8udHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VTdGF0ZSwgdXNlRWZmZWN0IH0gZnJvbSAncmVhY3QnO1xyXG5pbXBvcnQgeyB1c2VUaGVtZSB9IGZyb20gJy4uL2NvbnRleHRzL1RoZW1lQ29udGV4dCc7XHJcbmltcG9ydCB7IHVzZUF1dGggfSBmcm9tICcuLi9jb250ZXh0cy9BdXRoQ29udGV4dCc7XHJcbmltcG9ydCB7IFRvb2xiYXIgfSBmcm9tICcuL1Rvb2xiYXInO1xyXG5pbXBvcnQgeyBUaW1lbGluZSB9IGZyb20gJy4vVGltZWxpbmUnO1xyXG5pbXBvcnQgeyBSaWdodFBhbmVsIH0gZnJvbSAnLi9SaWdodFBhbmVsJztcclxuaW1wb3J0IHsgYXVkaW9FbmdpbmUgfSBmcm9tICcuLi9saWIvYXVkaW9FbmdpbmUnO1xyXG5pbXBvcnQgeyBUcmFjaywgUmVnaW9uLCBBdWRpb0VmZmVjdHMgfSBmcm9tICcuLi90eXBlcyc7XHJcbmltcG9ydCB7IHN1cGFiYXNlLCBkZWJ1ZyB9IGZyb20gJy4uL2xpYi9zdXBhYmFzZSc7XHJcbmltcG9ydCB7IHVzZUtleWJvYXJkU2hvcnRjdXRzIH0gZnJvbSAnLi4vaG9va3MvdXNlS2V5Ym9hcmRTaG9ydGN1dHMnO1xyXG5pbXBvcnQgeyBleHBvcnRQcm9qZWN0IH0gZnJvbSAnLi4vbGliL2V4cG9ydFV0aWxzJztcclxuXHJcbmV4cG9ydCBjb25zdCBTdHVkaW86IFJlYWN0LkZDID0gKCkgPT4ge1xyXG4gIGNvbnN0IHsgdGhlbWUgfSA9IHVzZVRoZW1lKCk7XHJcbiAgY29uc3QgeyB1c2VyLCBhY3RpbmdBc1VzZXJJZCB9ID0gdXNlQXV0aCgpO1xyXG4gIGNvbnN0IFt0cmFja3MsIHNldFRyYWNrc10gPSB1c2VTdGF0ZTxUcmFja1tdPihbXSk7XHJcbiAgY29uc3QgW3JlZ2lvbnMsIHNldFJlZ2lvbnNdID0gdXNlU3RhdGU8TWFwPHN0cmluZywgUmVnaW9uW10+PihuZXcgTWFwKCkpO1xyXG4gIGNvbnN0IFtjdXJyZW50UHJvamVjdElkLCBzZXRDdXJyZW50UHJvamVjdElkXSA9IHVzZVN0YXRlPHN0cmluZyB8IG51bGw+KG51bGwpO1xyXG4gIGNvbnN0IFtpc1BsYXlpbmcsIHNldElzUGxheWluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XHJcbiAgY29uc3QgW2lzUmVjb3JkaW5nLCBzZXRJc1JlY29yZGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XHJcbiAgY29uc3QgW2N1cnJlbnRUaW1lLCBzZXRDdXJyZW50VGltZV0gPSB1c2VTdGF0ZSgwKTtcclxuICBjb25zdCBbc2VsZWN0ZWRUcmFja0lkLCBzZXRTZWxlY3RlZFRyYWNrSWRdID0gdXNlU3RhdGU8c3RyaW5nIHwgbnVsbD4obnVsbCk7XHJcbiAgY29uc3QgW2x5cmljcywgc2V0THlyaWNzXSA9IHVzZVN0YXRlKCcnKTtcclxuXHJcbiAgY29uc3QgZWZmZWN0aXZlVXNlcklkID0gYWN0aW5nQXNVc2VySWQgfHwgdXNlcj8uaWQ7XHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBhdWRpb0VuZ2luZS5pbml0aWFsaXplKCk7XHJcbiAgICBsb2FkUHJvamVjdCgpO1xyXG5cclxuICAgIHJldHVybiAoKSA9PiB7XHJcbiAgICAgIGF1ZGlvRW5naW5lLmRpc3Bvc2UoKTtcclxuICAgIH07XHJcbiAgfSwgW2VmZmVjdGl2ZVVzZXJJZF0pO1xyXG5cclxuICBjb25zdCBsb2FkUHJvamVjdCA9IGFzeW5jICgpID0+IHtcclxuICAgIGlmICghZWZmZWN0aXZlVXNlcklkKSByZXR1cm47XHJcblxyXG4gICAgdHJ5IHtcclxuICAgICAgLy8gTG9hZCB0aGUgbGF0ZXN0IHByb2plY3Qgb3IgY3JlYXRlIGEgbmV3IG9uZVxyXG4gICAgICBjb25zdCB7IGRhdGE6IHByb2plY3RzIH0gPSBhd2FpdCBzdXBhYmFzZVxyXG4gICAgICAgIC5mcm9tKCdwcm9qZWN0cycpXHJcbiAgICAgICAgLnNlbGVjdCgnKicpXHJcbiAgICAgICAgLmVxKCd1c2VyX2lkJywgZWZmZWN0aXZlVXNlcklkKVxyXG4gICAgICAgIC5vcmRlcigndXBkYXRlZF9hdCcsIHsgYXNjZW5kaW5nOiBmYWxzZSB9KVxyXG4gICAgICAgIC5saW1pdCgxKTtcclxuXHJcbiAgICAgIGlmIChwcm9qZWN0cyAmJiBwcm9qZWN0cy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgY29uc3QgcHJvamVjdCA9IHByb2plY3RzWzBdO1xyXG4gICAgICAgIHNldEN1cnJlbnRQcm9qZWN0SWQocHJvamVjdC5pZCk7XHJcbiAgICAgICAgc2V0THlyaWNzKHByb2plY3QubHlyaWNzIHx8ICcnKTtcclxuXHJcbiAgICAgICAgLy8gTG9hZCB0cmFja3NcclxuICAgICAgICBjb25zdCB7IGRhdGE6IHRyYWNrc0RhdGEgfSA9IGF3YWl0IHN1cGFiYXNlXHJcbiAgICAgICAgICAuZnJvbSgndHJhY2tzJylcclxuICAgICAgICAgIC5zZWxlY3QoJyonKVxyXG4gICAgICAgICAgLmVxKCdwcm9qZWN0X2lkJywgcHJvamVjdC5pZCk7XHJcblxyXG4gICAgICAgIGlmICh0cmFja3NEYXRhKSB7XHJcbiAgICAgICAgICBzZXRUcmFja3ModHJhY2tzRGF0YSk7XHJcblxyXG4gICAgICAgICAgLy8gTG9hZCByZWdpb25zIGZvciBlYWNoIHRyYWNrXHJcbiAgICAgICAgICBjb25zdCByZWdpb25zTWFwID0gbmV3IE1hcDxzdHJpbmcsIFJlZ2lvbltdPigpO1xyXG4gICAgICAgICAgZm9yIChjb25zdCB0cmFjayBvZiB0cmFja3NEYXRhKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHsgZGF0YTogcmVnaW9uc0RhdGEgfSA9IGF3YWl0IHN1cGFiYXNlXHJcbiAgICAgICAgICAgICAgLmZyb20oJ3JlZ2lvbnMnKVxyXG4gICAgICAgICAgICAgIC5zZWxlY3QoJyonKVxyXG4gICAgICAgICAgICAgIC5lcSgndHJhY2tfaWQnLCB0cmFjay5pZCk7XHJcblxyXG4gICAgICAgICAgICBpZiAocmVnaW9uc0RhdGEpIHtcclxuICAgICAgICAgICAgICByZWdpb25zTWFwLnNldCh0cmFjay5pZCwgcmVnaW9uc0RhdGEpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBzZXRSZWdpb25zKHJlZ2lvbnNNYXApO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgZGVidWcubG9nKCdTdHVkaW8nLCB7IGFjdGlvbjogJ2xvYWRQcm9qZWN0JywgcHJvamVjdElkOiBwcm9qZWN0LmlkIH0pO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIC8vIENyZWF0ZSBhIG5ldyBwcm9qZWN0XHJcbiAgICAgICAgYXdhaXQgY3JlYXRlTmV3UHJvamVjdCgpO1xyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICBkZWJ1Zy5lcnJvcignU3R1ZGlvJywgZXJyb3IpO1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIGNvbnN0IGNyZWF0ZU5ld1Byb2plY3QgPSBhc3luYyAoKSA9PiB7XHJcbiAgICBpZiAoIWVmZmVjdGl2ZVVzZXJJZCkgcmV0dXJuO1xyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlXHJcbiAgICAgICAgLmZyb20oJ3Byb2plY3RzJylcclxuICAgICAgICAuaW5zZXJ0KHtcclxuICAgICAgICAgIHVzZXJfaWQ6IGVmZmVjdGl2ZVVzZXJJZCxcclxuICAgICAgICAgIG5hbWU6IGBQcm9qZWN0ICR7bmV3IERhdGUoKS50b0xvY2FsZURhdGVTdHJpbmcoKX1gLFxyXG4gICAgICAgICAgbHlyaWNzOiAnJyxcclxuICAgICAgICB9KVxyXG4gICAgICAgIC5zZWxlY3QoKVxyXG4gICAgICAgIC5zaW5nbGUoKTtcclxuXHJcbiAgICAgIGlmIChlcnJvcikgdGhyb3cgZXJyb3I7XHJcbiAgICAgIGlmIChkYXRhKSB7XHJcbiAgICAgICAgc2V0Q3VycmVudFByb2plY3RJZChkYXRhLmlkKTtcclxuICAgICAgICBkZWJ1Zy5sb2coJ1N0dWRpbycsIHsgYWN0aW9uOiAnY3JlYXRlTmV3UHJvamVjdCcsIHByb2plY3RJZDogZGF0YS5pZCB9KTtcclxuICAgICAgfVxyXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgZGVidWcuZXJyb3IoJ1N0dWRpbycsIGVycm9yKTtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBjb25zdCBoYW5kbGVQbGF5ID0gKCkgPT4ge1xyXG4gICAgaWYgKGlzUGxheWluZykge1xyXG4gICAgICBhdWRpb0VuZ2luZS5wYXVzZSgpO1xyXG4gICAgICBzZXRJc1BsYXlpbmcoZmFsc2UpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgYXVkaW9FbmdpbmUucGxheSgpO1xyXG4gICAgICBzZXRJc1BsYXlpbmcodHJ1ZSk7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgaGFuZGxlU3RvcCA9ICgpID0+IHtcclxuICAgIGF1ZGlvRW5naW5lLnN0b3AoKTtcclxuICAgIHNldElzUGxheWluZyhmYWxzZSk7XHJcbiAgICBzZXRDdXJyZW50VGltZSgwKTtcclxuICB9O1xyXG5cclxuICBjb25zdCBoYW5kbGVSZWNvcmQgPSBhc3luYyAoKSA9PiB7XHJcbiAgICBpZiAoaXNSZWNvcmRpbmcpIHtcclxuICAgICAgY29uc3QgYmxvYiA9IGF3YWl0IGF1ZGlvRW5naW5lLnN0b3BSZWNvcmRpbmcoKTtcclxuICAgICAgc2V0SXNSZWNvcmRpbmcoZmFsc2UpO1xyXG4gICAgICBcclxuICAgICAgLy8gU2F2ZSB0aGUgcmVjb3JkaW5nXHJcbiAgICAgIGlmIChjdXJyZW50UHJvamVjdElkICYmIHNlbGVjdGVkVHJhY2tJZCkge1xyXG4gICAgICAgIGF3YWl0IHNhdmVSZWNvcmRpbmcoYmxvYiwgc2VsZWN0ZWRUcmFja0lkKTtcclxuICAgICAgfVxyXG4gICAgfSBlbHNlIHtcclxuICAgICAgYXdhaXQgYXVkaW9FbmdpbmUuc3RhcnRSZWNvcmRpbmcoKTtcclxuICAgICAgc2V0SXNSZWNvcmRpbmcodHJ1ZSk7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgY29uc3Qgc2F2ZVJlY29yZGluZyA9IGFzeW5jIChibG9iOiBCbG9iLCB0cmFja0lkOiBzdHJpbmcpID0+IHtcclxuICAgIGlmICghY3VycmVudFByb2plY3RJZCkgcmV0dXJuO1xyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IGZpbGVuYW1lID0gYHJlY29yZGluZ18ke0RhdGUubm93KCl9LndhdmA7XHJcbiAgICAgIGNvbnN0IGZpbGVwYXRoID0gYCR7ZWZmZWN0aXZlVXNlcklkfS8ke2N1cnJlbnRQcm9qZWN0SWR9LyR7ZmlsZW5hbWV9YDtcclxuXHJcbiAgICAgIC8vIFVwbG9hZCB0byBTdXBhYmFzZSBTdG9yYWdlXHJcbiAgICAgIGNvbnN0IHsgZXJyb3I6IHVwbG9hZEVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZS5zdG9yYWdlXHJcbiAgICAgICAgLmZyb20oJ2F1ZGlvLWZpbGVzJylcclxuICAgICAgICAudXBsb2FkKGZpbGVwYXRoLCBibG9iKTtcclxuXHJcbiAgICAgIGlmICh1cGxvYWRFcnJvcikgdGhyb3cgdXBsb2FkRXJyb3I7XHJcblxyXG4gICAgICAvLyBDcmVhdGUgcmVnaW9uIGVudHJ5XHJcbiAgICAgIGNvbnN0IHsgZXJyb3I6IHJlZ2lvbkVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZVxyXG4gICAgICAgIC5mcm9tKCdyZWdpb25zJylcclxuICAgICAgICAuaW5zZXJ0KHtcclxuICAgICAgICAgIHRyYWNrX2lkOiB0cmFja0lkLFxyXG4gICAgICAgICAgZmlsZV9wYXRoOiBmaWxlcGF0aCxcclxuICAgICAgICAgIHN0YXJ0X3RpbWU6IGN1cnJlbnRUaW1lLFxyXG4gICAgICAgICAgZHVyYXRpb246IDEwLCAvLyBXaWxsIGJlIGNhbGN1bGF0ZWQgZnJvbSBibG9iXHJcbiAgICAgICAgICB0cmltX3N0YXJ0OiAwLFxyXG4gICAgICAgICAgdHJpbV9lbmQ6IDAsXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICBpZiAocmVnaW9uRXJyb3IpIHRocm93IHJlZ2lvbkVycm9yO1xyXG5cclxuICAgICAgZGVidWcubG9nKCdTdHVkaW8nLCB7IGFjdGlvbjogJ3NhdmVSZWNvcmRpbmcnLCBmaWxlcGF0aCB9KTtcclxuICAgICAgYXdhaXQgbG9hZFByb2plY3QoKTsgLy8gUmVsb2FkIHRvIHNob3cgbmV3IHJlZ2lvblxyXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgZGVidWcuZXJyb3IoJ1N0dWRpbycsIGVycm9yKTtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBjb25zdCBoYW5kbGVJbXBvcnRCZWF0ID0gYXN5bmMgKGZpbGU6IEZpbGUpID0+IHtcclxuICAgIGlmICghY3VycmVudFByb2plY3RJZCkgcmV0dXJuO1xyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IGZpbGVwYXRoID0gYCR7ZWZmZWN0aXZlVXNlcklkfS8ke2N1cnJlbnRQcm9qZWN0SWR9LyR7ZmlsZS5uYW1lfWA7XHJcblxyXG4gICAgICAvLyBVcGxvYWQgdG8gc3RvcmFnZVxyXG4gICAgICBjb25zdCB7IGVycm9yOiB1cGxvYWRFcnJvciB9ID0gYXdhaXQgc3VwYWJhc2Uuc3RvcmFnZVxyXG4gICAgICAgIC5mcm9tKCdhdWRpby1maWxlcycpXHJcbiAgICAgICAgLnVwbG9hZChmaWxlcGF0aCwgZmlsZSk7XHJcblxyXG4gICAgICBpZiAodXBsb2FkRXJyb3IpIHRocm93IHVwbG9hZEVycm9yO1xyXG5cclxuICAgICAgLy8gQ3JlYXRlIHRyYWNrXHJcbiAgICAgIGNvbnN0IHsgZGF0YTogdHJhY2tEYXRhLCBlcnJvcjogdHJhY2tFcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VcclxuICAgICAgICAuZnJvbSgndHJhY2tzJylcclxuICAgICAgICAuaW5zZXJ0KHtcclxuICAgICAgICAgIHByb2plY3RfaWQ6IGN1cnJlbnRQcm9qZWN0SWQsXHJcbiAgICAgICAgICB0eXBlOiAnYmVhdCcsXHJcbiAgICAgICAgICBmaWxlX3BhdGg6IGZpbGVwYXRoLFxyXG4gICAgICAgICAgcG9zaXRpb246IDAsXHJcbiAgICAgICAgfSlcclxuICAgICAgICAuc2VsZWN0KClcclxuICAgICAgICAuc2luZ2xlKCk7XHJcblxyXG4gICAgICBpZiAodHJhY2tFcnJvcikgdGhyb3cgdHJhY2tFcnJvcjtcclxuXHJcbiAgICAgIC8vIENyZWF0ZSByZWdpb25cclxuICAgICAgaWYgKHRyYWNrRGF0YSkge1xyXG4gICAgICAgIGF3YWl0IHN1cGFiYXNlLmZyb20oJ3JlZ2lvbnMnKS5pbnNlcnQoe1xyXG4gICAgICAgICAgdHJhY2tfaWQ6IHRyYWNrRGF0YS5pZCxcclxuICAgICAgICAgIGZpbGVfcGF0aDogZmlsZXBhdGgsXHJcbiAgICAgICAgICBzdGFydF90aW1lOiAwLFxyXG4gICAgICAgICAgZHVyYXRpb246IDYwLCAvLyBXaWxsIGJlIGNhbGN1bGF0ZWRcclxuICAgICAgICAgIHRyaW1fc3RhcnQ6IDAsXHJcbiAgICAgICAgICB0cmltX2VuZDogMCxcclxuICAgICAgICB9KTtcclxuICAgICAgfVxyXG5cclxuICAgICAgZGVidWcubG9nKCdTdHVkaW8nLCB7IGFjdGlvbjogJ2ltcG9ydEJlYXQnLCBmaWxlcGF0aCB9KTtcclxuICAgICAgYXdhaXQgbG9hZFByb2plY3QoKTtcclxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgIGRlYnVnLmVycm9yKCdTdHVkaW8nLCBlcnJvcik7XHJcbiAgICB9XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgaGFuZGxlU2F2ZVByb2plY3QgPSBhc3luYyAoKSA9PiB7XHJcbiAgICBpZiAoIWN1cnJlbnRQcm9qZWN0SWQpIHJldHVybjtcclxuXHJcbiAgICB0cnkge1xyXG4gICAgICBhd2FpdCBzdXBhYmFzZVxyXG4gICAgICAgIC5mcm9tKCdwcm9qZWN0cycpXHJcbiAgICAgICAgLnVwZGF0ZSh7XHJcbiAgICAgICAgICBseXJpY3MsXHJcbiAgICAgICAgICB1cGRhdGVkX2F0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXHJcbiAgICAgICAgfSlcclxuICAgICAgICAuZXEoJ2lkJywgY3VycmVudFByb2plY3RJZCk7XHJcblxyXG4gICAgICBkZWJ1Zy5sb2coJ1N0dWRpbycsIHsgYWN0aW9uOiAnc2F2ZVByb2plY3QnLCBwcm9qZWN0SWQ6IGN1cnJlbnRQcm9qZWN0SWQgfSk7XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICBkZWJ1Zy5lcnJvcignU3R1ZGlvJywgZXJyb3IpO1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIGNvbnN0IGhhbmRsZUVmZmVjdHNDaGFuZ2UgPSAoZWZmZWN0czogQXVkaW9FZmZlY3RzKSA9PiB7XHJcbiAgICBpZiAoc2VsZWN0ZWRUcmFja0lkKSB7XHJcbiAgICAgIGF1ZGlvRW5naW5lLmFwcGx5RWZmZWN0cyhzZWxlY3RlZFRyYWNrSWQsIGVmZmVjdHMpO1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIGNvbnN0IGhhbmRsZUV4cG9ydCA9IGFzeW5jICgpID0+IHtcclxuICAgIGlmICghY3VycmVudFByb2plY3RJZCkgcmV0dXJuO1xyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIGRlYnVnLmxvZygnU3R1ZGlvJywgeyBhY3Rpb246ICdleHBvcnQnLCBwcm9qZWN0SWQ6IGN1cnJlbnRQcm9qZWN0SWQgfSk7XHJcbiAgICAgIFxyXG4gICAgICAvLyBHZXQgcHJvamVjdCBkYXRhXHJcbiAgICAgIGNvbnN0IHsgZGF0YTogcHJvamVjdCB9ID0gYXdhaXQgc3VwYWJhc2VcclxuICAgICAgICAuZnJvbSgncHJvamVjdHMnKVxyXG4gICAgICAgIC5zZWxlY3QoJyonKVxyXG4gICAgICAgIC5lcSgnaWQnLCBjdXJyZW50UHJvamVjdElkKVxyXG4gICAgICAgIC5zaW5nbGUoKTtcclxuXHJcbiAgICAgIC8vIENvbGxlY3QgYXVkaW8gZmlsZXNcclxuICAgICAgY29uc3QgYXVkaW9GaWxlcyA9IG5ldyBNYXA8c3RyaW5nLCBCbG9iPigpO1xyXG4gICAgICBcclxuICAgICAgLy8gRm9yIG5vdywgY3JlYXRlIGEgc2ltcGxlIGV4cG9ydFxyXG4gICAgICBjb25zdCBwcm9qZWN0RGF0YSA9IHtcclxuICAgICAgICBwcm9qZWN0LFxyXG4gICAgICAgIHRyYWNrcyxcclxuICAgICAgICByZWdpb25zOiBBcnJheS5mcm9tKHJlZ2lvbnMuZW50cmllcygpKSxcclxuICAgICAgICBseXJpY3MsXHJcbiAgICAgIH07XHJcblxyXG4gICAgICBjb25zdCBibG9iID0gYXdhaXQgZXhwb3J0UHJvamVjdChwcm9qZWN0RGF0YSwgYXVkaW9GaWxlcyk7XHJcbiAgICAgIFxyXG4gICAgICAvLyBEb3dubG9hZCB0aGUgZmlsZVxyXG4gICAgICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xyXG4gICAgICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpO1xyXG4gICAgICBhLmhyZWYgPSB1cmw7XHJcbiAgICAgIGEuZG93bmxvYWQgPSBgJHtwcm9qZWN0Py5uYW1lIHx8ICdwcm9qZWN0J30udmliZXByb2plY3RgO1xyXG4gICAgICBhLmNsaWNrKCk7XHJcbiAgICAgIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcclxuXHJcbiAgICAgIGRlYnVnLmxvZygnU3R1ZGlvJywgeyBhY3Rpb246ICdleHBvcnRDb21wbGV0ZScgfSk7XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICBkZWJ1Zy5lcnJvcignU3R1ZGlvJywgZXJyb3IpO1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xyXG4gIHVzZUtleWJvYXJkU2hvcnRjdXRzKHtcclxuICAgIG9uUGxheTogaGFuZGxlUGxheSxcclxuICAgIG9uU3RvcDogaGFuZGxlU3RvcCxcclxuICAgIG9uUmVjb3JkOiBoYW5kbGVSZWNvcmQsXHJcbiAgICBvblNhdmU6IGhhbmRsZVNhdmVQcm9qZWN0LFxyXG4gICAgb25Nb3ZlQ3Vyc29yTGVmdDogKCkgPT4gc2V0Q3VycmVudFRpbWUoTWF0aC5tYXgoMCwgY3VycmVudFRpbWUgLSAxKSksXHJcbiAgICBvbk1vdmVDdXJzb3JSaWdodDogKCkgPT4gc2V0Q3VycmVudFRpbWUoY3VycmVudFRpbWUgKyAxKSxcclxuICB9KTtcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXYgXHJcbiAgICAgIGNsYXNzTmFtZT1cImgtc2NyZWVuIGZsZXggZmxleC1jb2wgb3ZlcmZsb3ctaGlkZGVuXCJcclxuICAgICAgc3R5bGU9e3sgYmFja2dyb3VuZDogdGhlbWUuY29sb3JzLmJhY2tncm91bmQgfX1cclxuICAgID5cclxuICAgICAgPFRvb2xiYXJcclxuICAgICAgICBpc1BsYXlpbmc9e2lzUGxheWluZ31cclxuICAgICAgICBpc1JlY29yZGluZz17aXNSZWNvcmRpbmd9XHJcbiAgICAgICAgb25QbGF5PXtoYW5kbGVQbGF5fVxyXG4gICAgICAgIG9uU3RvcD17aGFuZGxlU3RvcH1cclxuICAgICAgICBvblJlY29yZD17aGFuZGxlUmVjb3JkfVxyXG4gICAgICAgIG9uSW1wb3J0PXtoYW5kbGVJbXBvcnRCZWF0fVxyXG4gICAgICAgIG9uU2F2ZT17aGFuZGxlU2F2ZVByb2plY3R9XHJcbiAgICAgICAgb25FeHBvcnQ9e2hhbmRsZUV4cG9ydH1cclxuICAgICAgLz5cclxuICAgICAgXHJcbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleC0xIGZsZXggb3ZlcmZsb3ctaGlkZGVuXCI+XHJcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4LTEgb3ZlcmZsb3ctYXV0b1wiPlxyXG4gICAgICAgICAgPFRpbWVsaW5lXHJcbiAgICAgICAgICAgIHRyYWNrcz17dHJhY2tzfVxyXG4gICAgICAgICAgICByZWdpb25zPXtyZWdpb25zfVxyXG4gICAgICAgICAgICBjdXJyZW50VGltZT17Y3VycmVudFRpbWV9XHJcbiAgICAgICAgICAgIG9uVGltZUNoYW5nZT17c2V0Q3VycmVudFRpbWV9XHJcbiAgICAgICAgICAgIG9uVHJhY2tTZWxlY3Q9e3NldFNlbGVjdGVkVHJhY2tJZH1cclxuICAgICAgICAgICAgc2VsZWN0ZWRUcmFja0lkPXtzZWxlY3RlZFRyYWNrSWR9XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgICA8UmlnaHRQYW5lbFxyXG4gICAgICAgICAgbHlyaWNzPXtseXJpY3N9XHJcbiAgICAgICAgICBvbkx5cmljc0NoYW5nZT17c2V0THlyaWNzfVxyXG4gICAgICAgICAgb25FZmZlY3RzQ2hhbmdlPXtoYW5kbGVFZmZlY3RzQ2hhbmdlfVxyXG4gICAgICAgIC8+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKTtcclxufTtcclxuIl0sImZpbGUiOiJDOi9Vc2Vycy9BcHBsZS9Eb2N1bWVudHMvR2l0aHViL1ZpYmVMYWIyL3NyYy9jb21wb25lbnRzL1N0dWRpby50c3gifQ==