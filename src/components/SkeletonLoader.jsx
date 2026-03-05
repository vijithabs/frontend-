function SkeletonLoader() {
    return (
        <div className="p-4 w-60">
            <div className="animate-pulse">

                {/* Thumbnail */}
                <div className="bg-gray-300 h-48 w-full rounded-lg"></div>

                {/* Channel + title */}
                <div className="flex mt-3 gap-3">

                    {/* Channel image */}
                    <div className="bg-gray-300 h-10 w-10 rounded-full"></div>

                    {/* Title */}
                    <div className="flex-1 space-y-2">
                        <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
                        <div className="bg-gray-300 h-4 w-1/2 rounded"></div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default SkeletonLoader