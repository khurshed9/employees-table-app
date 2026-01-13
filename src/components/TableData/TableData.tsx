import axios from "axios";
import {useInfiniteQuery} from "@tanstack/react-query";
import "./TableData.css"
import {useInView} from "react-intersection-observer";
import {Fragment, useEffect, useState} from "react";
import {tableColumns} from "../../shared/constance/tableColumns.ts";
import {FormData} from "../FormData/FormData.tsx";

export const TableData = () => {

    const [ isModalOpen, setIsModalOpen] = useState(false);

    const handleModalOpen = () => {
        setIsModalOpen(true);
    }

    const LIMIT = 10;

    const requestDate = async ({pageParam}: {pageParam: number}) => {
        const res = await axios.get(`http://localhost:5000/employees?_start=${pageParam}&_limit=${LIMIT}`);
        const data = res.data;

        const newPage = data.length === LIMIT ? pageParam + LIMIT : null;

        return {
            data,
            currentPage: pageParam,
            newPage
        }
    };

    const { data, status, error, fetchNextPage} = useInfiniteQuery({
        queryKey: ["employees"],
        queryFn: requestDate,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => lastPage.newPage,
    });

    const { ref, inView} = useInView();

    useEffect(() => {
        if (inView) {
            fetchNextPage();
        }
    }, [fetchNextPage, inView]);

    return (
        <>
            <div className="date-table">

                <div className="date-table-top">
                    <div className="table-top-header">
                        <h1>Employees</h1>
                        <button onClick={() => handleModalOpen()}>+ Add Employee</button>
                    </div>
                    {isModalOpen && (
                        <FormData onClose={() => setIsModalOpen(false)}/>
                    )}

                    <table>
                        <thead>
                            <tr className="table-headers">
                                {tableColumns.map(col => (
                                    <th key={col.key}>{col.label}</th>
                                ))}
                            </tr>
                        </thead>
                    </table>
                </div>

                {status === "pending" ? <div>Loading</div> :
                 status === "error" ? <div>{error.message}</div>:
                     <div className='table-container'>
                         <table>
                             <tbody className="employee-columns">
                                 {data?.pages.map((page) => (
                                    <Fragment key={page.currentPage}>
                                        {page.data.map((item: any) => (
                                            <tr key={item.id} className="employee-column">
                                                <td>{item.name}</td>
                                                <td>{item.age}</td>
                                                <td>{item.email}</td>
                                                <td>{item.city}</td>
                                                <td>{item.country}</td>
                                                <td>{item.phone}</td>
                                                <td>{item.gender}</td>
                                                <td>{item.role}</td>
                                                <td>{item.status}</td>
                                                <td>{item.level}</td>
                                                <td>{item.experience}</td>
                                            </tr>
                                        ))}
                                    </Fragment>
                                ))}
                             </tbody>
                         </table>

                         <div ref={ref}></div>
                     </div>
                 }
            </div>
        </>
    )
}