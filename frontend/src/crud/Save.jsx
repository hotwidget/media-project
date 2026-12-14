import {useState} from 'react';
import api from '../api/axios.js'

function Save({onBack}) {

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    function resetForm() {
        setTitle('');
        setCategory('');
        setDescription('');
        setError('');
    }
 
    async function insertContent(e) {
        e.preventDefault();
        if(!title.trim() || !category.trim() || !description.trim()) {
            //alert('모든 항목을 입력하세요.');
            return;
        }

        const content = {
            title : title,
            category : category,
            description : description
        }

        try {
            setSaving(true);
            console.log("insertContent() 시도 ~~~~~~~~");
            const response  = await api.post('/mariadb/contents', content);
            console.log("insertContent() 성공 ~~~~~~~~");
            alert(response.data.message);
            setError('');
            onBack();
        } catch(error) {
            console.error(error);
            setError('콘텐츠 등록 실패');
        } finally {
            setSaving(false);
        }
    }

    return (
        <main>
            <div>{error && {error}}</div>
            <form onSubmit={insertContent}>
                <table border='1'>
                    <tr><td>Title</td><td><input type="text" name='title'
                        value={title} onChange={(e) => setTitle(e.target.value)} required/></td></tr>
                    <tr><td>Category</td><td><input type="text" name='category' id='category'
                        value={category} onChange={(e) => setCategory(e.target.value)} required/></td></tr>
                    <tr><td>Description</td><td><input type="text" name='description' id='description'
                        value={description} onChange={(e) => setDescription(e.target.value)} required/></td></tr>
                    <tr><td colspan='2' align='center'><input type="submit" value='저장'/>
                    <button type="button" onClick={resetForm} disabled={saving}>초기화</button></td></tr>

                </table>              
            </form>
        </main>
    );
}
export default Save;