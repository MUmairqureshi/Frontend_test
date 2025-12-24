import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';

import profile from '../../assets/images/profile.png';
import logo from '../../assets/images/logo.svg';

const Header = () => {
  return (
    <Navbar bg='light' expand='lg' className='shadow-sm main-header bg-white'>
      <Container>
        {/* Brand */}
        <Navbar.Brand href='#home'>
          <img src={logo} alt='' />
        </Navbar.Brand>

        {/* Mobile Toggle */}
        <Navbar.Toggle aria-controls='main-navbar' />

        {/* Collapsible Content */}
        <Navbar.Collapse id='main-navbar'>
          {/* Left Menu */}
          <Nav className='me-auto mb-2 mb-lg-0'>
            <Nav.Link href='#' className='active'>
              Find Jobs
            </Nav.Link>
            <Nav.Link href='#'>Top Companies</Nav.Link>
            <Nav.Link href='#'>Job Tracker</Nav.Link>
            <Nav.Link href='#'>My Calendar</Nav.Link>
            <Nav.Link href='#'>Documents</Nav.Link>
            <Nav.Link href='#'>Messages</Nav.Link>
            <Nav.Link href='#'>Notifications</Nav.Link>
          </Nav>

          {/* Right Side */}
          <div className='d-flex align-items-center gap-2'>
            {/* Search */}
            <Form className='d-flex'>
              <Form.Control
                type='search'
                placeholder='Search'
                className='me-2'
              />
            </Form>

            {/* Button */}
            <Button variant='primary' className='bg-blue'>
              Resume Builder
            </Button>

            {/* Profile Image */}
            <Image
              src={profile}
              roundedCircle
              width='40'
              height='40'
              alt='Profile'
              style={{ objectFit: 'cover' }}
            />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
