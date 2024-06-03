import React, { useEffect, useState } from 'react';
import { Redirect } from 'react-router-dom';
import { connect } from 'react-redux';

import firebase from '../firebase';

import PageLoader from '../components/PageLoader';
import Navbar from '../components/Navbar';
import Header from '../components/Header';
import StudentSearch from '../components/StudentSearch';
import TopTen from '../components/TopTen';
import PointsBreakdown from '../components/PointsBreakdown';
import StageChallenge from '../components/StageChallenge';
import YearTotals from '../components/YearTotals';
import HouseTotals from '../components/HouseTotals';
import Footer from '../components/Footer';

const Dashboard = props => {
  const [topTenLoaded, setTopTenLoaded] = useState(false)
  const [yearTotalsLoaded, setYearTotalsLoaded] = useState(false)
  const [houseTotalsLoaded, setHouseTotalsLoaded] = useState(false)
  const [stageChallengeLoaded, setStageChallangeLoaded] = useState(false)

  localStorage.setItem('last-page', '/dashboard');

  if (!props.authUser) return <Redirect to="/login" />

  return (
    <>
      {
        (topTenLoaded && yearTotalsLoaded && houseTotalsLoaded && stageChallengeLoaded) ? <></> : <PageLoader />
      }
      <Navbar />
      <Header heading="Dashboard" subheading={props.authUser.email} />
      <main className="pb-8 pb-md-11 mt-md-n6">
        <div className="container-xl">
          <div className="col-12 col-md-12">
            <StudentSearch />
            <TopTen loaded={setTopTenLoaded} />
            <PointsBreakdown />
            <StageChallenge loaded={setStageChallangeLoaded} />
            <YearTotals loaded={setYearTotalsLoaded} />
            <HouseTotals loaded={setHouseTotalsLoaded} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

const mapStateToProps = (state) => {
  return { authUser: state.auth.authUser }
}

export default connect(mapStateToProps)(Dashboard);