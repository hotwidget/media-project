import { useState, useEffect } from 'react';
import api from '../api/axios';

function Edit({ id, onBack }) {

    return (
        <section>

            <h2>콘텐츠 상세 조회</h2>


                <table>

                    <tbody>
                        <tr>
                            <th>번호</th>
                            <td>{id}</td>
                        </tr>
                    </tbody>

                </table>


            <button onClick={onBack}>
                목록으로 돌아가기
            </button>

        </section>
    );
}

export default Edit;