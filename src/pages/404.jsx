import * as React from 'react';
import PropTypes from 'prop-types';

import Layout from '../components/Layout';
import SEO from '../components/SEO';

const NotFoundPage = ({ location }) => (
  <Layout>
    <SEO title="404: Not found" location={location} noindex />
    <h1>404: Not Found</h1>
    <p>You just hit a route that doesn&#39;t exist... the sadness.</p>
  </Layout>
);

NotFoundPage.propTypes = {
  location: PropTypes.shape({
    pathname: PropTypes.string,
  }),
};

NotFoundPage.defaultProps = {
  location: null,
};

export default NotFoundPage;
