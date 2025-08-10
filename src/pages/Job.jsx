import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSingleHandler } from "../utils/FetchHandlers";
import { fetchSkillsByIds } from "../utils/skillsHelper";
import LoadingComTwo from "../components/shared/LoadingComTwo";
import { MdAccessTime } from "react-icons/md";
import Navbar from "../components/shared/Navbar";
import BottomNav from "../components/shared/BottomNav";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";

dayjs.extend(advancedFormat);

const Job = () => {
    const { id } = useParams();
    const [skillNames, setSkillNames] = useState([]);

    const {
        isLoading,
        isError,
        data: job,
        error,
    } = useQuery({
        queryKey: ["job", id],
        queryFn: () => getSingleHandler(`https://job-portal-server-theta-olive.vercel.app/api/jobs/${id}`),
    });

    // Fetch skill names from skill IDs
    useEffect(() => {
        const loadSkillNames = async () => {
            if (job?.job_skills?.length > 0) {
                const skills = await fetchSkillsByIds(job.job_skills);
                setSkillNames(skills.map(skill => skill.name));
            }
        };
        loadSkillNames();
    }, [job]);

    if (isLoading) {
        return <LoadingComTwo />;
    }

    if (isError) {
        return <h2 className="text-center text-red-600 mt-10 text-xl">{error?.message}</h2>;
    }

    return (
        <>
            <Navbar />
            <Wrapper>
                <div className="top-row">
                    <h2 className="title">
                        <span className="capitalize">job title: </span>
                        {job?.position}
                    </h2>
                    <h4 className="company">
                        <span className="fancy">posted by: </span>
                        {job?.company}
                    </h4>
                    <h4 className="post-date">
                        <MdAccessTime className="text-lg mr-1" />
                        {dayjs(job?.result?.created_at).format("MMM Do, YYYY")}
                    </h4>
                </div>

                <div className="middle-row">
                    <div className="description">
                        <h3 className="sec-title">Description</h3>
                        <p>{job?.job_description}</p>
                    </div>

                    <h4 className="deadline">
                        Deadline: <span>{dayjs(job?.job_deadline).format("MMM Do, YYYY")}</span>
                    </h4>

                    <h4 className="vacancy">
                        Job Vacancy: <span>{job?.job_vacancy}</span>
                    </h4>

                    <div className="requirement">
                        <h3 className="sec-title">Requirements</h3>
                        <ul>
                            {skillNames.length > 0 ? (
                                skillNames.map((skillName) => (
                                    <li key={skillName}>{skillName}</li>
                                ))
                            ) : (
                                <li>No skills listed</li>
                            )}
                        </ul>
                    </div>

                    <div className="facility">
                        <h3 className="sec-title">Facilities</h3>
                        <ul>
                            {job?.job_facilities?.map((facility) => (
                                <li key={facility}>{facility}</li>
                            ))}
                        </ul>
                    </div>

                    <h4 className="salary">
                        Salary: <span>{job?.job_salary} TK</span>
                    </h4>

                    <div className="apply">
                        <h3 className="sec-title">To apply</h3>
                        <p className="intro">Send your CV/resume</p>
                        <p className="info">Email: {job?.job_contact}</p>
                    </div>
                </div>
                <BottomNav />
            </Wrapper>
        </>
    );
};

const Wrapper = styled.section`
    padding: 2rem 1rem;
    max-width: 1000px;
    margin: 0 auto;
    margin-bottom: calc(20px + 1vw);
    width: 100%;
    box-sizing: border-box;

    .top-row {
        margin-bottom: calc(30px + 1vw);
        padding: 0 1rem;
    }

    .top-row .title {
        font-size: calc(1.5rem + 1vw);
        text-align: center;
        line-height: 1.3;
    }

    .top-row .company {
        font-size: 1.1rem;
        text-align: center;
        text-transform: capitalize;
        font-weight: 600;
        margin-top: 0.5rem;
        opacity: 0.75;
    }

    .top-row .post-date {
        font-size: 0.9rem;
        font-weight: 600;
        text-transform: capitalize;
        text-align: center;
        opacity: 0.75;
        margin-top: 0.5rem;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .middle-row {
        padding: 0 1rem;
    }

    .middle-row .description h3,
    .middle-row .requirement .sec-title,
    .middle-row .facility .sec-title,
    .middle-row .apply h3 {
        font-size: 1.2rem;
        font-weight: 600;
        text-transform: capitalize;
        opacity: 0.8;
        text-decoration: underline;
        margin-bottom: 0.5rem;
    }

    .middle-row .description p {
        margin-top: 0.5rem;
        font-size: 1rem;
        font-weight: 400;
        opacity: 0.95;
        text-align: justify;
        line-height: 1.6;
    }

    .middle-row .deadline,
    .middle-row .vacancy,
    .middle-row .salary {
        font-size: 1.1rem;
        font-weight: 600;
        opacity: 0.8;
        margin: 1rem 0;
    }

    .middle-row .requirement,
    .middle-row .facility {
        margin: 1.5rem 0;
    }

    .middle-row .requirement ul,
    .middle-row .facility ul {
        margin-top: 0.5rem;
        list-style: circle;
        margin-left: 1.5rem;
    }

    .middle-row .requirement ul li,
    .middle-row .facility ul li {
        font-size: 1rem;
        font-weight: 400;
        opacity: 0.95;
        text-transform: capitalize;
        padding: 0.25rem 0;
        line-height: 1.5;
    }

    .middle-row .apply p {
        margin-top: 0.5rem;
        font-size: 1rem;
        font-weight: 400;
        opacity: 0.95;
    }

    .middle-row .apply p.intro {
        text-transform: capitalize;
    }

    .middle-row .apply p.info {
        font-weight: 600;
        opacity: 0.8;
    }

    @media (max-width: 768px) {
        padding: 1.5rem 1rem;

        .top-row .title {
            font-size: 1.5rem;
        }

        .top-row .company {
            font-size: 1rem;
        }

        .middle-row {
            padding: 0 0.5rem;
        }

        .middle-row .description h3,
        .middle-row .requirement .sec-title,
        .middle-row .facility .sec-title,
        .middle-row .apply h3 {
            font-size: 1.1rem;
        }

        .middle-row .description p,
        .middle-row .requirement ul li,
        .middle-row .facility ul li,
        .middle-row .apply p {
            font-size: 0.95rem;
        }

        .middle-row .deadline,
        .middle-row .vacancy,
        .middle-row .salary {
            font-size: 1rem;
        }
    }

    @media (max-width: 480px) {
        padding: 1rem 0.75rem;

        .top-row {
            padding: 0 0.5rem;
        }

        .middle-row {
            padding: 0 0.25rem;
        }

        .top-row .title {
            font-size: 1.3rem;
        }

        .middle-row .requirement ul,
        .middle-row .facility ul {
            margin-left: 1rem;
        }
    }
`;

export default Job;