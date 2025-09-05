import React, { useEffect } from 'react';
type Film = {
    id: number;
    name: string;
    createdAt: string;
};
export default function de08() {
    const [films, setFilms] = React.useState<Film[]>([]);
    const [newFilmName, setNewFilmName] = React.useState<string>('');
    const [isEditing, setIsEditing] = React.useState<number | null>(null);
    const [editFilmName, setEditFilmName] = React.useState<string>('');
    const [showDeleteConfirm, setShowDeleteConfirm] = React.useState<number | null>(null);
    const handleAddFilm = () => {
        if (newFilmName.trim()) {
            const newFilm: Film = {
                id: Date.now(),
                name: newFilmName,
                createdAt: new Date().toLocaleString(),
            };
            setFilms([...films, newFilm]);
            setNewFilmName('');
        }
    };
    const handleEditFilm = (id: number) => {
        const updatedFilms = films.map(film =>
            film.id === id ? { ...film, name: editFilmName } : film
        );
        setFilms(updatedFilms);
        setIsEditing(null);
        setEditFilmName('');
    };
    const handleDeleteFilm = (id: number) => {
        const updatedFilms = films.filter(film => film.id !== id);
        setFilms(updatedFilms);
        setShowDeleteConfirm(null);
    };
    useEffect(() => {
        const storedFilms = localStorage.getItem('films');
        if (storedFilms) {
            setFilms(JSON.parse(storedFilms));
        }
    }, []);
    useEffect(() => {
        localStorage.setItem('films', JSON.stringify(films));
    }, [films]);

    return (
        <div style={{ backgroundColor: '#9254de', width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px 0' }}>
            <div style={{ textAlign: 'center' }}>
                <h2 style={{ color: 'white' }}>Quản lý phim chiếu</h2>
                <p style={{ color: 'white' }}>Thêm, sửa và quản lý các bộ phim chuẩn bị được chiếu</p>
            </div>
            <div style={{ textAlign: 'center', backgroundColor: 'white', width: '90%', margin: 'auto', borderRadius: '10px', padding: ' 10px' }}>
                <p style={{ display: 'flex', justifyContent: 'space-between' }}>Tên phim:</p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'start' }}>
                    <input value={newFilmName} onChange={(e) => setNewFilmName(e.target.value)} placeholder='Nhập tên phim chuẩn bị chiếu' style={{ border: '1px solid #e4e1e6', borderRadius: '5px', padding: '5px', width: '90%' }} />
                    <button onClick={handleAddFilm} style={{ backgroundColor: '#bdbbbe', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', }}> ➕ Thêm phim</button>
                </div>
            </div>
            <div style={{ textAlign: 'center', backgroundColor: '#bdb6c122', width: '90%', margin: 'auto', borderRadius: '10px', padding: ' 10px' }}>
                <h3 style={{ color: 'white' }}> 🎥 Danh sách phim</h3>
                <p style={{ color: 'white' }}> {films.length} phim </p>
            </div>
            <div style={{ textAlign: 'center', width: '90%', margin: 'auto', borderRadius: '10px', padding: ' 10px', display: 'flex', flexDirection: 'row', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>

                {films.map(film => (
                    <div key={film.id} style={{ backgroundColor: 'white', width: '200px', borderRadius: '10px', padding: '10px', textAlign: 'left', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                        <div>
                            <p style={{ margin: 0 }}>{film.name}</p>
                            <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{film.createdAt}</p>
                            <button onClick={() => setIsEditing(film.id)} style={{ backgroundColor: '#bdbbbe', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', }}> ✏️ Sửa</button>
                            <button onClick={() => setShowDeleteConfirm(film.id)} style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', }}> 🗑️ Xóa</button>
                        </div>
                    </div>
                ))}
                {isEditing !== null && (
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                            <input value={editFilmName} onChange={(e) => setEditFilmName(e.target.value)} placeholder='Nhập tên phim mới' style={{ border: '1px solid #e4e1e6', borderRadius: '5px', padding: '5px', width: '90%', marginBottom: '10px' }} />
                            <button onClick={() => handleEditFilm(isEditing)} style={{ backgroundColor: '#52c41a', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', marginRight: '10px' }}> 💾 Lưu</button>
                            <button onClick={() => setIsEditing(null)} style={{ backgroundColor: '#bdbbbe', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', }}> ❌ Hủy</button>
                        </div>
                    </div>
                )}
                {showDeleteConfirm !== null && (
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                            <p>Bạn có chắc muốn xóa phim này không?</p>
                            <button onClick={() => handleDeleteFilm(showDeleteConfirm)} style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', marginRight: '10px' }}> 🗑️ Xóa</button>
                            <button onClick={() => setShowDeleteConfirm(null)} style={{ backgroundColor: '#bdbbbe', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', }}> ❌ Hủy</button>
                        </div>
                    </div>
                )}
                {films.length === 0 && (
                    <p style={{ color: 'white' }}>🎪 <br /> Hãy thêm phim đầu tiên để bắt đầu quản lý.</p>
                )}

            </div>

        </div>
    );
}
