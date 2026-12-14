import {useState} from 'react'
import List from './crud/List'
import Save from './crud/Save'
import Edit from './crud/Edit'
import api from './api/axios';

function App() {
    const [page, setPage] = useState('');
    const [selectedId, setSelectedId] = useState(null);
    const [error, setError] = useState('');

    function onBack() {
        setPage('list');
    }
    
    function showDetail(id) {
        setSelectedId(id);
        setPage('edit');
    }

    async function deleteOne(id) {
        try {
            console.log('try App.deleteOne() ~~~~~~~~~')
            await api.delete(`/mariadb/contents/${id}`);
            setPage('list');
        } catch(error) {
            console.error(error);
            setError('콘텐츠 삭제에 실패했습니다.');
        }
    }

    return (
        <main>
            <h1>React</h1>
            
            <nav>
                <button onClick={() => setPage('home')}>처음으로</button>
                <button onClick={() => setPage('list')}>목록보기</button>
                <button onClick={() => setPage('save')}>저장하기</button>  
            </nav>

            <section>
                {page == 'home' && ("홈")}
                {page == 'list' && <List onSelect={showDetail}/>}
                {page == 'save' && <Save onBack={onBack}/>}
                {page == 'edit' && <Edit id={selectedId} onBack={onBack} onDelete={deleteOne}/>}
            </section>
        </main>
    );
}
export default App;