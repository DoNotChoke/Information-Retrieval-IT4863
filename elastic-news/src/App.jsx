import React, { useState } from "react";

export default function App() {
    const [keyword, setKeyword] = useState("");
    const [news, setNews] = useState([]);
    const [selectedNews, setSelectedNews] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [size] = useState(5);
    const [total, setTotal] = useState(0);

    const fetchNews = async (keyword, page = 1) => {
        if (!keyword.trim()) return;
        setLoading(true);
        setError("");
        setSelectedNews(null);

        try {
            const res = await fetch(
                `/api/news/search?q=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
            );
            if (!res.ok) throw new Error(`Server error: ${res.status}`);
            const data = await res.json();

            setNews(data.news || []);
            setPage(data.page || 1);
            setTotal(data.total || 0);
        } catch (err) {
            setError("Không thể tải dữ liệu: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        setPage(1);
        fetchNews(keyword, 1);
    };

    const handleViewDetail = async (id) => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`/api/news/${id}`);
            if (!res.ok) throw new Error(`Server error: ${res.status}`);
            const data = await res.json();
            setSelectedNews(data);
        } catch (err) {
            setError("Không thể tải chi tiết: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const totalPages = Math.ceil(total / size);

    const handleChangePage = (newPage) => {
        if (newPage < 1 || newPage > totalPages) return;
        setPage(newPage);
        fetchNews(keyword, newPage);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
                <h1 className="text-2xl font-bold mb-4 text-center text-indigo-600">
                    📰 Tìm kiếm bài viết
                </h1>

                {/* Search bar */}
                <div className="flex gap-2 mb-6">
                    <input
                        type="text"
                        placeholder="Nhập từ khóa..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-indigo-500 text-white px-4 py-2 rounded-xl hover:bg-indigo-600"
                    >
                        Tìm kiếm
                    </button>
                </div>

                {loading && <p className="text-gray-500">Đang tải...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && !selectedNews && (
                    <>
                        <div className="space-y-4">
                            {news.length === 0 ? (
                                <p className="text-gray-400 text-center">Chưa có kết quả</p>
                            ) : (
                                news.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleViewDetail(item.id)}
                                        className="border rounded-xl p-4 hover:shadow-md cursor-pointer transition"
                                    >
                                        <h2 className="text-lg font-semibold text-indigo-700 mb-1">
                                            {item.title}
                                        </h2>
                                        <p className="text-sm text-gray-500 mb-1">
                                            Nhãn: {item.label || "Không có"}
                                        </p>
                                        <p className="text-gray-600 line-clamp-2">
                                            {item.content?.slice(0, 120)}...
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-3 mt-6">
                                <button
                                    onClick={() => handleChangePage(page - 1)}
                                    disabled={page === 1}
                                    className={`px-3 py-1 rounded-lg border ${
                                        page === 1
                                            ? "text-gray-400 border-gray-200"
                                            : "text-indigo-600 border-indigo-400 hover:bg-indigo-50"
                                    }`}
                                >
                                    ← Trước
                                </button>

                                <span className="text-gray-700">
                  Trang {page} / {totalPages}
                </span>

                                <button
                                    onClick={() => handleChangePage(page + 1)}
                                    disabled={page === totalPages}
                                    className={`px-3 py-1 rounded-lg border ${
                                        page === totalPages
                                            ? "text-gray-400 border-gray-200"
                                            : "text-indigo-600 border-indigo-400 hover:bg-indigo-50"
                                    }`}
                                >
                                    Sau →
                                </button>
                            </div>
                        )}
                    </>
                )}

                {selectedNews && (
                    <div className="mt-6">
                        <button
                            onClick={() => setSelectedNews(null)}
                            className="text-indigo-600 hover:underline mb-4"
                        >
                            ← Quay lại
                        </button>
                        <h2 className="text-xl font-bold mb-2">{selectedNews.title}</h2>
                        <p className="text-sm text-gray-500 mb-2">
                            Nhãn: {selectedNews.label || "Không có"}
                        </p>
                        <div className="text-gray-700 whitespace-pre-line">
                            {selectedNews.content}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
