import React from 'react';
import './SkeletonCard.css';

function SkeletonCard({ style }) {
    return (
        <div className="gc-skeleton gc-card-skeleton" style={style}>
            {/* Poster skeleton */}
            <div className="skel-poster" />

            {/* Body skeleton */}
            <div className="skel-body">
                <div className="skel-line skel-title" />
                <div className="skel-line skel-meta" />
                <div className="skel-line skel-meta skel-short" />
                <div className="skel-btn" />
            </div>
        </div>
    );
}

export default SkeletonCard;
