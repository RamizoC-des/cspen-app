import React from 'react';
import {Outlet, NavLink} from 'react-router-dom';

const HelpLayout = () => {
  return (
    <div>
      <h2>Website Help</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, impedit!
      </p>

      <nav>
        <NavLink to="faq">View the FAQs</NavLink>
        <NavLink to="contact">See the Contact</NavLink>
        <NavLink></NavLink>
      </nav>

      <Outlet />
    </div>
  );
};

export default HelpLayout;
