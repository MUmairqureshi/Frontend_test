import React from 'react';

const SimilarTags = ({ tags }) => {
  return (
    <div className='mb-4 d-flex align-items-center flex-wrap gap-2'>
      <p className='text-muted me-2 mb-0'>Similar:</p>

      {tags.map((tag, index) => (
        <button key={index} className='btn btn-outline-secondary px-3'>
          {tag}
        </button>
      ))}
    </div>
  );
};

export default SimilarTags;
