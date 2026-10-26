import GlobalLoader from "./components/ui/GlobalLoader";

export default function RootLoading() {
  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center px-4">
      <GlobalLoader fullScreen={false} text="Loading admin portal..." />
    </div>
  );
}
