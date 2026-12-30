import { Link, graphql } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';
import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

import Layout from '../components/Layout';
import SEO from '../components/SEO';
import PrimaryLink from '../components/styles/PrimaryLink';
import PhoneIcon from '../images/icons/phone.svg';

const halfColumnSizes = '(min-width: 960px) 448px, (min-width: 768px) 45vw, 40vw';
const fullWidthSizes = '(min-width: 960px) 928px, calc(100vw - 3.2rem)';
const logoRowSizes = '(min-width: 768px) 220px, 80vw';

const IndexPage = ({
  location,
  data: {
    site: {
      siteMetadata: { contactInfo, description },
    },
  },
}) => (
  <Layout>
    <SEO title="GCSE & A Level Exam Centre" description={description} location={location} />

    <p>
      Telephone:&nbsp;
      <PrimaryLink href={`tel:${contactInfo.phone}`} aria-label={`Call us on ${contactInfo.phone}`}>
        <PhoneIcon />
        {contactInfo.phone}
      </PrimaryLink>
      Exam Centre Mobile:&nbsp;
      <PrimaryLink
        block
        href={`${contactInfo.whatsappLink}`}
        aria-label={`Text us on WhatsApp at ${contactInfo.whatsapp}`}
      >
        <PhoneIcon />
        {contactInfo.whatsapp}
      </PrimaryLink>
    </p>

    <p>
      &nbsp; Email:
      <PrimaryLink reversed href={`mailto:${contactInfo.email}`}>
        {contactInfo.email}
      </PrimaryLink>
    </p>

    <h1>The leading private candidate exam centre across the subjects and exam boards</h1>
    <p>Your Private Candidate Exam Centre</p>

    <ImageGrid>
      <StaticImage
        src="../images/OCR+Exam+Centre+Tutors+and+Exams.png"
        alt="OCR Exam Centre Tutors and Exams"
        sizes={logoRowSizes}
      />
      <StaticImage src="../images/edexcel+exam+centres.png" alt="edexcel exam centres" sizes={logoRowSizes} />
      <StaticImage
        src="../images/Cambridge+International+Exam+Centre.png"
        alt="Cambridge International Exam Centre tutors and exams"
        sizes={logoRowSizes}
      />
      <StaticImage src="../images/AQA+Exam+centre.png" alt="AQA Exam Centre tutors and exams" sizes={logoRowSizes} />
    </ImageGrid>

    <p>
      <b>
        The Exam House <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A level Exam Centre
      </b>
      &nbsp; for pupils and private candidates. Including access arrangements. Alongside our exam tutors.
    </p>

    <ul>
      <li>
        AQA <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A Level exam centre
      </li>
      <li>
        Cambridge International <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A Level exam
        centre
      </li>
      <li>
        Edexcel <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A Level exam centre
      </li>
      <li>
        <abbr title="Oxford Cambridge and RSA">OCR</abbr>&nbsp;
        <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A Level exam centre
      </li>
      <li>Computer Based Exams</li>
      <li>
        Fast Track <abbr title="Association of Chartered Certified Accountants">ACCA</abbr> courses
      </li>
      <li>Centre Assessed Grades</li>
    </ul>

    <StaticImage src="../images/Acca+Exam+Centre.png" alt="Acca Exam Centre" width={320} sizes="320px" />

    <h2>
      Exam Tutors for our fast <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A level courses
      and exams #Tutors&Exams
    </h2>

    <p>
      The <Link to="/blog">Exam Blog</Link> is regularly updated with the latest exam news and opinion on the exam
      industry.
    </p>

    <span>The Exams are at:</span>
    <address>{contactInfo.address}</address>

    <HalfColumns>
      <StaticImage
        src="../images/Exam+House+Private+Candidate+Exam+centre.jpg"
        alt="Exam house private candidate exam centre"
        sizes={halfColumnSizes}
      />

      <div>
        <h2>
          The Exam House brings full access to exams. Be it home educators, distance learners or excluded exam
          candidates. A safe, warm and open exam environment.
        </h2>

        <p>
          Including EHC plans and access arrangements across the equalities act of 2010. Quality&nbsp;
          <abbr title="General Certificate of Secondary Education">GCSE</abbr> & A level private candidate Exam centre
          for AQA, Edexcel, <abbr title="Oxford Cambridge and RSA">OCR</abbr> and Cambridge International
        </p>
      </div>
    </HalfColumns>

    <StaticImage
      src="../images/Exam+Centre+Exam+House+tutors+and+exams.png"
      alt="Exam Centre Exam House Tutors and Exams"
      width={300}
      sizes="300px"
    />

    <h2>
      <Link to="/tuition-centres">Our Tuition & Exam Centres</Link>
    </h2>

    <HalfColumns>
      <StaticImage src="../images/Exams.jpg" alt="Exams" sizes={halfColumnSizes} />

      <div>
        <h2>Full exam services for pupils and candidates at our exam centre. </h2>
        <p>
          Across the <abbr title="General Certificate of Secondary Education">GCSE</abbr> and A level exam boards.
          Including <abbr title="Assessment and Qualifications Alliance">AQA</abbr>, Edexcel,&nbsp;
          <abbr title="Oxford Cambridge and RSA">OCR</abbr> and Cambridge International
        </p>
      </div>
    </HalfColumns>

    <h2>The Leading Independent Private Candidate Exam Centre</h2>
    <p>
      While offering the widest choice of exams for&nbsp;
      <abbr title="General Certificate of Secondary Education">GCSE</abbr> and A level. Whilst deploying&nbsp;
      <Link to="/computer-based-exams">Computer Based Exams</Link> for a range of professions.
    </p>

    <p>
      We also bring&nbsp; fast <abbr title="General Certificate of Secondary Education">GCSE</abbr> and A levels &nbsp;
      along with exam centre services to pupils and outside candidates.
    </p>

    <nav>
      <ul>
        <li>
          <Link to="/fast-gcse-courses">
            Fast <abbr title="General Certificate of Secondary Education">GCSE</abbr> Courses
          </Link>
        </li>
        <li>
          <Link to="/fast-track-a-level-courses">Fast Track A level Courses</Link>
        </li>
        <li>
          <Link to="/gcse-exam-centre">
            <abbr title="General Certificate of Secondary Education">GCSE</abbr> Exam Centre
          </Link>
        </li>
        <li>
          <Link to="/access-arrangements">Access Arrangements</Link>
        </li>
        <li>
          <Link to="/the-process">Our Process</Link>
        </li>
        <li>
          <Link to="/home-schooling">Home Schooling Clients </Link>
        </li>
        <li>
          <Link to="/partnerships">Partnerships</Link>
        </li>
        <li>
          <Link to="/blog/what-are-centre-assessed-grades">Centre Assessed Grades</Link>
        </li>
        <li>
          <Link to="/a-level-science-practical-endorsement">A Level Science Practicals</Link>
        </li>
      </ul>

      <p>
        A short piece on <Link to="/blog/why-we-have-exams">why we have exams</Link>
      </p>
    </nav>

    <h2>
      <abbr title="Assessment and Qualifications Alliance">AQA</abbr>, Edexcel,&nbsp;
      <abbr title="Oxford Cambridge and RSA">OCR</abbr> and Cambridge international Exam Centre
    </h2>
    <p>#tuition #tutors&exams</p>
    <p>#examcentres</p>

    <p>Assessing the candidates outside the mainstream! #homeed #privatecandidates #distancelearning</p>

    <HalfColumns>
      <StaticImage
        src="../images/The+Exam+House+GCSE+&+A+level+Exam+Centre+for+Edexcel,+AQA,+OCR+and+Cambridge+International.jpg"
        alt="The Exam House GCSE & A level Exam Centre for Edexcel, AQA, OCR and Cambridge International"
        sizes={halfColumnSizes}
      />

      <div>
        <h2>Quality Access Arrangements</h2>
        <p>
          For <abbr title="General Certificate of Secondary Education">GCSE</abbr> and A level candidates at the Exam
          House. Providing help and support across the file compiling. Including EHC plans
        </p>
      </div>
    </HalfColumns>

    <ImageGrid column>
      <StaticImage src="../images/edexcel+exam+centres.png" alt="EDEXCEL" sizes={fullWidthSizes} />
      <StaticImage
        src="../images/Cambridge+International+Exam+Centre.png"
        alt="Cambridge International Exam Centre"
        sizes={fullWidthSizes}
      />
    </ImageGrid>

    <ul className="list-bare">
      <li>
        <abbr title="Assessment and Qualifications Alliance">AQA</abbr> exam centre
      </li>
      <li>Cambridge International exam centre</li>
      <li>Edexcel exam centre</li>
      <li>
        <abbr title="Oxford Cambridge and RSA">OCR</abbr> exam centre
      </li>
      <li>Access Arrangements</li>
      <li>Tutors & Exams</li>
      <li>Private Candidates</li>
    </ul>

    <ImageGrid column>
      <StaticImage src="../images/AQA+Exam+centre.png" alt="AQA Exam centre" sizes={fullWidthSizes} />
      <StaticImage src="../images/UKRLP+Exam+house.png" alt="UKRLP Exam house" sizes={fullWidthSizes} />
      <StaticImage src="../images/UCAS+Exam+House.png" alt="UCAS Exam House" sizes={fullWidthSizes} />
    </ImageGrid>
  </Layout>
);

IndexPage.propTypes = {
  location: PropTypes.shape({
    pathname: PropTypes.string,
  }).isRequired,
  data: PropTypes.shape({
    site: PropTypes.shape({
      siteMetadata: PropTypes.shape({
        contactInfo: PropTypes.shape({
          phone: PropTypes.string,
          whatsapp: PropTypes.string,
          whatsappLink: PropTypes.string,
          email: PropTypes.string,
          address: PropTypes.string,
        }),
        description: PropTypes.string,
        socialMedia: PropTypes.shape({
          linkedin: PropTypes.string,
        }),
        links: PropTypes.shape({
          privateCandidateAssessedGrades: PropTypes.string,
        }),
      }),
    }),
  }).isRequired,
};

export default IndexPage;

// PAGE QUERY

export const query = graphql`
  query HomePageQuery {
    site {
      siteMetadata {
        description
        contactInfo {
          phone
          whatsapp
          whatsappLink
          email
          address
        }

        socialMedia {
          linkedin
        }

        links {
          privateCandidateAssessedGrades
        }
      }
    }
  }
`;

// STYLES

const HalfColumns = styled.div`
  display: grid;
  grid-template-columns: 40% minmax(0, 1fr);
  align-items: center;
  gap: 3.2rem;
  margin: 8rem 0;

  & h2 {
    font-size: 1.6rem;
  }

  & p {
    font-size: 1.2rem;
  }

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;

    & h2 {
      font-size: 3.6rem;
    }

    & p {
      font-size: 1.8rem;
    }
  }
`;

const ImageGrid = styled.div`
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: center;
  margin: 4rem 0 8rem;

  & > .gatsby-image-wrapper:not(:last-of-type) {
    margin-bottom: 3.2rem;
  }

  @media (min-width: 768px) {
    flex-direction: ${(props) => (props.column ? 'column' : 'row')};

    & > .gatsby-image-wrapper:not(:last-of-type) {
      margin-bottom: ${(props) => (props.column ? '6rem' : '0')};
      margin-right: ${(props) => (props.column ? 0 : '3.2rem')};
    }
  }
`;
