import { useState } from 'react';
import api from '../api/axios';

function ContentInsert({ onBack }) {

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    async function insertContent(e) {

        e.preventDefault();

        // 1. 입력값 확인
        if (!title.trim() || !category.trim() || !description.trim()) {

            setError('모든 항목을 입력하세요.');
            return;

        }

        // 2. 전송할 데이터 생성
        const content = {
            title: title,
            category: category,
            description: description
        };

        try {

            setSaving(true);
            setError('');

            // 3. FastAPI POST 요청
            const response = await api.post(
                '/mariadb/contents',
                content
            );

            // 4. 등록 결과 출력
            alert(response.data.message);

            // 5. 콘텐츠 목록으로 이동
            onBack();

        } catch (error) {

            console.error(error);
            setError('콘텐츠 등록에 실패했습니다.');

        } finally {

            setSaving(false);

        }
    }

    function resetForm() {

        setTitle('');
        setCategory('');
        setDescription('');
        setError('');

    }

    return (
        <section className="content-insert">

            <h2>콘텐츠 등록</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={insertContent}>

                <div className="form-group">

                    <label htmlFor="title">제목</label>

                    <input
                        id="title"
                        type="text"
                        placeholder="콘텐츠 제목을 입력하세요."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="category">카테고리</label>

                    <input
                        id="category"
                        type="text"
                        placeholder="카테고리를 입력하세요."
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="description">내용</label>

                    <textarea
                        id="description"
                        placeholder="콘텐츠 내용을 입력하세요."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={6}
                        required
                    />

                </div>

                <div className="form-buttons">

                    <button
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? '등록 중...' : '콘텐츠 등록'}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        disabled={saving}
                    >
                        초기화
                    </button>

                    <button
                        type="button"
                        onClick={onBack}
                        disabled={saving}
                    >
                        목록으로 돌아가기
                    </button>

                </div>

            </form>

        </section>
    );
}

export default ContentInsert;