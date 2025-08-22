import './home.scss';
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Col, Row, Card, CardBody, CardTitle, Button } from 'reactstrap';
import { REDIRECT_URL, getLoginUrl } from 'app/shared/util/url-utils';
import { useAppSelector } from 'app/config/store';
import { fetchAndStoreToken } from 'app/shared/util/token-utils';

export const Home = () => {
  const account = useAppSelector(state => state.authentication.account);
  const pageLocation = useLocation();
  const navigate = useNavigate();

  // On login, fetch JWT from backend and store in localStorage
  useEffect(() => {
    if (account && account.login) {
      // Use the utility function to fetch and store the JWT token
      fetchAndStoreToken()
        .then(success => {
          if (success) {
            console.warn('JWT token successfully fetched and stored');

            // Redirect to selected UI
            // const uiName = localStorage.getItem('UI_NAME');
            // if (uiName) {
            //   localStorage.removeItem('UI_NAME');
            //   window.location.href = `http://192.168.7.147:8080/${uiName}`;
            // } else {
            //   const redirectURL = localStorage.getItem(REDIRECT_URL);
            //   if (redirectURL) {
            //     window.location.href = `${window.location.origin}${redirectURL}`;
            //   }
            // }
          } else {
            console.error('Failed to fetch and store JWT token');
          }
        })
        .catch(err => {
          console.error('Error in token fetch process:', err);
        });
    }
  }, [account]);

  const handleUILogin = (uiName: string) => {
    localStorage.setItem('UI_NAME', uiName);
    navigate(getLoginUrl(), {
      state: { from: pageLocation },
    });
  };

  const uiCards = [
    { name: 'Agent UI', key: 'agent-ui' },
    { name: 'Supervisor', key: 'supervisor-ui' },
    { name: 'Web UI', key: 'web-ui' },
    { name: 'Support', key: 'support-ui' },
  ];

  return (
    <Row className="mt-5">
      {uiCards.map(ui => (
        <Col md="3" key={ui.key}>
          <Card className="shadow-sm text-center">
            <CardBody>
              <CardTitle tag="h5">{ui.name}</CardTitle>
              <Button color="primary" onClick={() => handleUILogin(ui.key)}>
                Go to Login
              </Button>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default Home;
// import './home.scss';

// import React, { useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// import { Alert, Col, Row } from 'reactstrap';

// import { REDIRECT_URL, getLoginUrl } from 'app/shared/util/url-utils';
// import { useAppSelector } from 'app/config/store';

// export const Home = () => {
//   const account = useAppSelector(state => state.authentication.account);
//   const pageLocation = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const redirectURL = localStorage.getItem(REDIRECT_URL);
//     if (redirectURL) {
//       localStorage.removeItem(REDIRECT_URL);
//       location.href = `${location.origin}${redirectURL}`;
//     }
//   });

//   return (
//     <Row>
//       <Col md="3" className="pad">
//         <span className="hipster rounded" />
//       </Col>
//       <Col md="9">
//         <h1 className="display-4">Welcome, Java Hipster!</h1>
//         <p className="lead">This is your homepage</p>
//         {account?.login ? (
//           <div>
//             <Alert color="success">You are logged in as user &quot;{account.login}&quot;.</Alert>
//           </div>
//         ) : (
//           <div>
//             <Alert color="warning">
//               If you want to
//               <span>&nbsp;</span>
//               <a
//                 className="alert-link"
//                 onClick={() =>
//                   navigate(getLoginUrl(), {
//                     state: { from: pageLocation },
//                   })
//                 }
//               >
//                 sign in
//               </a>
//               , you can try the default accounts:
//               <br />- Administrator (login=&quot;admin&quot; and password=&quot;admin&quot;) <br />- User (login=&quot;user&quot; and
//               password=&quot;user&quot;).
//             </Alert>
//           </div>
//         )}
//         <p>If you have any question on JHipster:</p>

//         <ul>
//           <li>
//             <a href="https://www.jhipster.tech/" target="_blank" rel="noopener noreferrer">
//               JHipster homepage
//             </a>
//           </li>
//           <li>
//             <a href="https://stackoverflow.com/tags/jhipster/info" target="_blank" rel="noopener noreferrer">
//               JHipster on Stack Overflow
//             </a>
//           </li>
//           <li>
//             <a href="https://github.com/jhipster/generator-jhipster/issues?state=open" target="_blank" rel="noopener noreferrer">
//               JHipster bug tracker
//             </a>
//           </li>
//           <li>
//             <a href="https://gitter.im/jhipster/generator-jhipster" target="_blank" rel="noopener noreferrer">
//               JHipster public chat room
//             </a>
//           </li>
//           <li>
//             <a href="https://twitter.com/jhipster" target="_blank" rel="noopener noreferrer">
//               follow @jhipster on Twitter
//             </a>
//           </li>
//         </ul>

//         <p>
//           If you like JHipster, don&apos;t forget to give us a star on{' '}
//           <a href="https://github.com/jhipster/generator-jhipster" target="_blank" rel="noopener noreferrer">
//             GitHub
//           </a>
//           !
//         </p>
//       </Col>
//     </Row>
//   );
// };

// export default Home;
