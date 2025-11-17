import React from 'react'; 
import { Head, usePage } from '@inertiajs/react';
import Header from './Header';
import SearchBar from './SearchBar';
import Footer from './Footer';

const Layout = ({ title, auth, children }) => {
  const { props } = usePage();

  return (
    <>
      <Head title={title} />
      <Header auth={auth} />
      <SearchBar/>

      {props.flash?.success && (
        <div className="bg-green-100 text-green-800 px-4 py-2 rounded mb-4 text-center mx-auto w-full max-w-xl">
          {props.flash.success}
        </div>
      )}

      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;