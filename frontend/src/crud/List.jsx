import {useState, useEffect} from 'react';
import api from '../api/axios'

import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';

import 'datatables.net-dt/css/dataTables.dataTables.css';

DataTable.use(DT);

function List({onSelect}) {

    const [contents, setContents] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        selectAll();
    }, [])

    async function selectAll() {
        try {
            console.log('try ~~')

            const response = await api.get('/mariadb/contents');

            setContents(response.data)
            setError('')

        } catch(error) {
            console.error(error);
            setError('콘텐츠 조회에 실패했습니다.');
        }
    }

    const columns = [
        {data: 'id', title: '아이디', className: 'dt-center', width: '8%'},
        {data: 'title', title: '제목', className: 'dt-head-center dt-body-left', width: '22%'},
        {data: 'category', title: '카테고리', className: 'dt-center', width: '10%'},
        {data: 'description', title: '내용', className: 'dt-head-center dt-body-left', width: '60%'}
    ];

    const options = {

        pageLength: 10,
        lengthMenu: [10, 25, 50, 100],

        searching: true,
        ordering: true,
        paging: true,

        order: [[0, 'desc']],

        language: {
            search: '검색:',
            lengthMenu: '_MENU_ 개씩 보기',
            info: '전체 _TOTAL_개 중 _START_ ~ _END_',
            infoEmpty: '데이터가 없습니다.',
            zeroRecords: '검색 결과가 없습니다.',
            emptyTable: '콘텐츠가 없습니다.',

            paginate: {
                first: '처음',
                last: '마지막',
                next: '다음',
                previous: '이전'
            }
        }
    };

    return (
        <main>

            <h1>목록보기</h1>

            <div>{error}</div>

            <div style={{ width: '90%', margin: '0 auto' }}>
            <DataTable
                data={contents}
                columns={columns}
                options={options}
                className="display"

                slots={{
                    1: (data, row) => (
                        <a href="#" onClick={(e) => {
                            e.preventDefault();
                            onSelect(row.id);
                        }}>
                            {data}
                        </a>
                    )
                }}
            />
            </div>
        </main>
    );
}

export default List;