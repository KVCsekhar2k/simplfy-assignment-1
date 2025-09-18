import React from 'react';

const UserCard = ({ user }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;
  const address = `${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`;

  return (
    <div className="card mb-4">
      <img src={avatarUrl} className="card-img-top" alt="Avatar" style={{ height: '200px', objectFit: 'contain' }} />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text">
          <strong>Email:</strong> {user.email}<br />
          <strong>Phone:</strong> {user.phone}<br />
          <strong>Address:</strong> {address}<br />
          <strong>Website:</strong> {user.website}<br />
          <strong>Company:</strong> {user.company.name}
        </p>
      </div>
    </div>
  );
};

export default UserCard;