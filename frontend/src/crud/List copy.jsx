import {useState, useEffect} from 'react';
import api from '../api/axios.js'

function List({onSelect}) {

    const [contents, setContents] = useState([]);
    const [error, setError] = useState('No Error');

    useEffect(() => {
        selectAll();
    }, []);

    
    async function selectAll() {
        try {
            console.log('try List.selectAll() ~~~~~~~~~')
            const response  = await api.get('/mariadb/contents');
            setContents(response.data);
            setError('');
        } catch(error) {
            console.error();
            setError('콘텐츠 조회에 실패했습니다.');
        }
    }

    async function deleteOne(id) {
        try {
            console.log('try List.deleteOne() ~~~~~~~~~')
            await api.delete(`/mariadb/contents/${id}`);
            await selectAll();
        } catch(error) {
            console.error();
            setError('콘텐츠 삭제에 실패했습니다.');
        }
    }

    return (
        <main>
            <div>{error}</div>
            <div>
                <table border='1'>
                    <thead>
                        <tr><th>아이디</th><th>제목</th><th>카테고리</th><th>설명</th></tr>
                    </thead>
                    <tbody>
                        {contents.map((any_name) => (
                            <tr key={any_name.id}>
                                <td>
                                    <a href='#'
                                        className="id-link"
                                        onClick={() => deleteOne(any_name.id)}
                                    >
                                        {any_name.id}
                                    </a>
                                </td>
                                <td>
                                    <a href='#'
                                        className="title-link"
                                        onClick={() => onSelect(any_name.id)}
                                    >
                                        {any_name.title}
                                    </a>
                                </td>
                                <td>{any_name.category}</td>
                                <td>{any_name.description}</td>
                            </tr>
                        ))}
                    </tbody>                  
                </table>
            </div>
        </main>
    );
}
export default List;