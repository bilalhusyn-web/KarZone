import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <>
      <Helmet>
        <title>404 | Page Not Found - KarZone</title>
        <meta
          name="description"
          content="The page you're looking for could not be found. Return to KarZone homepage."
        />
      </Helmet>

      <style>{`
        .karzone-404 {
          min-height: 85vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          box-sizing: border-box;
          background: linear-gradient(135deg, #101827, #1d293b);
          color: #ffffff;
          font-family: Arial, sans-serif;
          text-align: center;
        }

        .karzone-404-content {
          width: 100%;
          max-width: 650px;
          margin: auto;
        }

        .karzone-404-number {
          font-size: clamp(110px, 22vw, 190px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -8px;
          color: #f5a623;
          margin: 0;
          text-shadow: 0 8px 30px rgba(245, 166, 35, 0.2);
        }

        .karzone-404 h2 {
          font-size: clamp(24px, 5vw, 38px);
          margin: 22px 0 12px;
          color: #ffffff;
        }

        .karzone-404 p {
          color: #b9c2d0;
          font-size: 16px;
          line-height: 1.8;
          margin: 0 auto 30px;
          max-width: 480px;
        }

        .karzone-404-link {
          display: inline-block;
          background: #f5a623;
          color: #101827;
          text-decoration: none;
          padding: 14px 30px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 15px;
          transition: all 0.25s ease;
        }

        .karzone-404-link:hover {
          background: #ffc15b;
          color: #101827;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(245, 166, 35, 0.2);
        }

        .karzone-404-link:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 4px;
        }

        @media (max-width: 480px) {
          .karzone-404 {
            min-height: 75vh;
            padding: 30px 16px;
          }

          .karzone-404-number {
            letter-spacing: -4px;
          }

          .karzone-404 p {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .karzone-404-link {
            transition: none;
          }
        }
      `}</style>

      <main className="karzone-404">
        <div className="karzone-404-content">
          <h1 className="karzone-404-number">404</h1>

          <h2>Looks like you took a wrong turn!</h2>

          <p>
            Sorry, the page you're looking for doesn't exist
            or may have been moved. Let's get you back on the road.
          </p>

          <Link to="/" className="karzone-404-link">
            Back to Homepage
          </Link>
        </div>
      </main>
    </>
  );
}

export default PageNotFound;