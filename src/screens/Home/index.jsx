import React from 'react';
import DefaultLaayout from '../../components/DefaultLaayout';
import JobCard from '../../components/JobCard';

import profile from '../../assets/images/profile.png';
import profileBG from '../../assets/images/profile-bg.png';
import teamsLogo from '../../assets/images/teams.png';
import { BiSearch } from 'react-icons/bi';
import SimilarTags from '../../components/SimilarTags';

const jobsData = [
  {
    id: 1,
    title: 'UI/UX Designer',
    company: 'Teams',
    location: 'Seattle, USA (Remote)',
    time: '1 day ago',
    applicants: 22,
    logo: teamsLogo,
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    company: 'Teams',
    location: 'California, USA',
    time: '2 days ago',
    applicants: 15,
    logo: teamsLogo,
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Teams',
    location: 'Remote',
    time: '3 days ago',
    applicants: 30,
    logo: teamsLogo,
  },
  {
    id: 4,
    title: 'UI/UX Designer',
    company: 'Teams',
    location: 'Remote',
    time: '3 days ago',
    applicants: 30,
    logo: teamsLogo,
  },
];

const Home = () => {
  return (
    <DefaultLaayout>
      <section className='py-5'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-3'>
              <div className='card border-0 shadow-sm rounded-4 overflow-hidden'>
                <div className='position-relative'>
                  <img src={profileBG} className='img-fluid' />

                  <img
                    src={profile}
                    className='rounded-circle border border-3 border-white position-absolute top-100 start-50 translate-middle'
                    width='80'
                    height='80'
                  />
                </div>

                <div className='card-body text-center mt-4'>
                  <h5 className='fw-bold mb-1'>Albert Flores</h5>
                  <p className='mb-2 text-black'>
                    Senior Product Designer | UI/UX Designer | Graphic Designer
                    | Web...
                  </p>
                  <p className='text-muted small'>Clinton, Maryland</p>
                </div>
              </div>

              <div className='card border-0 shadow-sm rounded-4 mt-3'>
                <ul className='list-group list-group-flush p-3'>
                  <li className='list-group-item d-flex justify-content-between px-0'>
                    <span>Profile Visitors</span>
                    <span className='text-blue'>140</span>
                  </li>
                  <li className='list-group-item d-flex justify-content-between px-0'>
                    <span>Resume Viewers</span>
                    <span className='text-blue'>20</span>
                  </li>
                  <li className='list-group-item d-flex justify-content-between px-0'>
                    <span>My Jobs</span>
                    <span className='text-blue'>88</span>
                  </li>
                </ul>
              </div>

              <div className='card border-0 shadow-sm rounded-4 mt-3 p-3'>
                <div className='d-flex justify-content-between align-items-center'>
                  <div>
                    <h6 className='mb-0'>My calendar</h6>
                    <small className='text-muted'>Upcoming Interviews</small>
                  </div>
                  <span>⌄</span>
                </div>
              </div>
            </div>
            <div className='col-md-9'>
              <div className='mb-4'>
                <h4 className='fw-bold h4-title'>
                  Find your Dream Job,{' '}
                  <span className='text-blue'>Albert!</span>
                </h4>
                <p className='text-muted'>
                  Explore the latest job openings and apply for the best
                  opportunities available today!
                </p>
              </div>

              <div className='card border-0 shadow-sm rounded-2 p-3 mb-4'>
                <div className='row g-2 align-items-center'>
                  <div className='col-md-5'>
                    <input
                      type='text'
                      className='form-control border-0'
                      placeholder='Job Title, Company, or Keywords'
                    />
                  </div>

                  <div className='col-md-3'>
                    <select className='form-select border-lr'>
                      <option>Select Location</option>
                      <option>Remote</option>
                      <option>USA</option>
                    </select>
                  </div>

                  <div className='col-md-2'>
                    <select className='form-select border-0'>
                      <option>Job Type</option>
                      <option>Full Time</option>
                      <option>Part Time</option>
                    </select>
                  </div>

                  <div className='col-md-2 text-end'>
                    <button className='btn bg-blue w-100'>
                      <BiSearch /> Search
                    </button>
                  </div>
                </div>
              </div>

              <SimilarTags tags={['Frontend', 'Backend', 'Graphic Designer']} />

              <div className='mb-4'>
                <div className='d-flex align-items-center gap-3 mb-3'>
                  <h5 className=' mb-0'>Featured Jobs</h5>
                  <a href='#' className='text-blue'>
                    See Featured Jobs
                  </a>
                </div>
                <div className='row g-3'>
                  {jobsData.map((job) => (
                    <div className='col-md-3'>
                      <JobCard key={job.id} job={job} />
                    </div>
                  ))}
                </div>
              </div>
              <div className='mb-4'>
                <div className='d-flex align-items-center gap-3 mb-3'>
                  <h5 className=' mb-0'>Recommended Jobs</h5>
                  <a href='#' className='text-blue'>
                    See Recommended Jobs
                  </a>
                </div>
                <div className='row g-3'>
                  {jobsData.map((job) => (
                    <div className='col-md-3'>
                      <JobCard key={job.id} job={job} />
                    </div>
                  ))}
                </div>
              </div>
              <div className='mb-4'>
                <div className='d-flex align-items-center gap-3 mb-3'>
                  <h5 className=' mb-0'>Latest Jobs</h5>
                  <a href='#' className='text-blue'>
                    See Latest Jobs
                  </a>
                </div>
                <div className='row g-3'>
                  {jobsData.map((job) => (
                    <div className='col-md-3'>
                      <JobCard key={job.id} job={job} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </DefaultLaayout>
  );
};

export default Home;
