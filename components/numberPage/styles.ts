import { up } from "styled-breakpoints";
import styled from "styled-components";

export const StyledNumberSection = styled.div`
  padding: 1rem;
  width: auto;

  ${up("md")} {
    /* width: 700px; */
  }

  ${up("lg")} {
    /* width: 800px; */
  }

  table {
    /* width: 700px; */
    /* background-color: red; */
    border-spacing: 0;
    /* border: 1px solid var(--table-border-color); */
    width: 100%;
    box-shadow: 0px 0px 2px var(--primary-color);
    border-radius: var(--border-radius);
    margin-top: 12px;
    margin-bottom: 7px;
    /* border-radius: 10px; */
    /* overflow: hidden; */

    thead {
      /* background-color: var(--primary-color); */
      color: var(--primary-color);
    }

    tr {
      :last-child {
        td {
          border-bottom: 0;
          border-radius: 10px;
        }
      }
    }

    th,
    td {
      margin: 0;
      padding: 0.5rem;
      border-bottom: 1px solid var(--table-border-color);
      /* text-align: left; */
      /* border-right: 1px solid var(--table-border-color); */

      :last-child {
        /* border-radius: 20px; */
        /* border-right: 0; */
      }
    }

    td {
      letter-spacing: 1px;
    }
  }

  .pagination {
    padding: 0.5rem;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-inline: auto;
    flex-direction: column;

    ${up("md")} {
      flex-direction: row;
    }
  }
`;