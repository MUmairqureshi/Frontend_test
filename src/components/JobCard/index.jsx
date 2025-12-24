import React from 'react';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { BsClock } from 'react-icons/bs';
import { FiBookmark } from 'react-icons/fi';

const JobCard = ({ job }) => {
  return (
    <div className='card border-0 shadow-sm rounded-4 h-100 p-3 job-card'>
      {/* Promoted */}
      <small className='text-muted fw-medium'>Promoted</small>

      {/* Title */}
      <div className='d-flex align-items-center gap-1 mt-2 mb-3'>
        <img
          src={job.logo}
          alt={job.company}
          width='44'
          height='44'
          className='rounded-3'
        />
        <div>
          <h6 className='mb-0 fw-semibold'>{job.title}</h6>
          <small className='text-muted'>{job.company}</small>
        </div>
      </div>

      {/* Location */}
      <div className='d-flex align-items-center gap-2 text-muted mb-1'>
        <HiOutlineLocationMarker />
        <p>{job.location}</p>
      </div>

      {/* Time & Applicants */}
      <div className='d-flex align-items-center gap-2 text-muted mb-3'>
        <BsClock />
        <p>
          {job.time} ·{' '}
          <span className='text-blue fw-medium'>
            {job.applicants} applicants
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className='d-flex justify-content-between align-items-center mt-auto'>
        <button className='btn bg-blue px-4'>Apply Now</button>
        <FiBookmark size={25} className='text-muted cursor-pointer' />
      </div>
    </div>
  );
};

export default JobCard;
