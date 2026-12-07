export default function ToolBar() {
    return (
        <div className="h-[40px] border-b-[#242424] border-b-[1px] flex items-center gap-[1em] p-[1em]">
            <div className="flex">
                <button className="toolbar-btn">
                    File
                </button>
                <button className="toolbar-btn">
                    Edit
                </button>
            </div>
        </div>
    )
}