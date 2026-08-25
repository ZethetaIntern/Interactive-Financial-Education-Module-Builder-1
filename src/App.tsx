import { TopBar } from './components/layout/TopBar';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { BottomBar } from './components/layout/BottomBar';
import { EditorCanvas } from './components/editor/EditorCanvas';
import { LivePreviewModal } from './components/preview/LivePreviewModal';

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-surface-50 text-surface-900 font-sans selection:bg-primary-200 selection:text-primary-900">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <LeftSidebar />
        <main className="flex-1 overflow-y-auto bg-surface-100 relative shadow-inner">
          <EditorCanvas />
        </main>
        <RightSidebar />
      </div>
      <BottomBar />
      <LivePreviewModal />
    </div>
  );
}

export default App;
