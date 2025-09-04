import { showSuccessToast } from "@/utils/utilityFunctions";
import Table from "../Table";
import { StyledNumberSection } from "./styles";
import { useState, useRef, useMemo, useCallback } from "react";
import { ACTIVE_PHONE_NUMBER_COLUMNS } from "@/constants/table/columns";
import { FetchDataProps, SetTableDataProps } from "@/types/component";

function Section1() {
  const [dataCache, setDataCache] = useState<[]>([]);
  const [data, setData] = useState<[]>([]);
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(0);
  const fetchIdRef = useRef(0);

  const columns = useMemo(
    () => ACTIVE_PHONE_NUMBER_COLUMNS,
    []
  );

  const setTableData = useCallback(({ data, pageSize, pageIndex }: SetTableDataProps) => {
    const startRow = pageSize * pageIndex;
    const endRow = startRow + pageSize;
    const slicedData = data.slice(startRow, endRow)
    setData(data);
    setLoading(false);
  }, [])

  const fetchData = useCallback(
    ({ pageSize, pageIndex }: FetchDataProps) => {
      console.log(`Page & Size ${pageIndex} ${pageSize}`);
      // Give this fetch an ID
      const fetchId = ++fetchIdRef.current;
      setLoading(true);

      if (dataCache.length > 0) {
        console.log(`setting from cache...`);

        setTableData({ data: dataCache, pageSize, pageIndex });
      } else if (fetchId == fetchIdRef.current) {
        let url = `/api/boughtNums?pageNum=${pageIndex}&pSize=${pageSize}`;

        fetch(url)
          .then((res) => res.json())
          .then((data) => {
            debugger;

            const pageCount = Math.ceil(data["numbersList"].length / pageSize)
            const tableData = { data: data["numbersList"], pageSize, pageIndex }

            setDataCache(data["numbersList"]);
            setPageCount(pageCount);

            showSuccessToast(data["result"]);
            setTableData(tableData);
          });
      }
    },

    []
  );

  console.log(`Nums ${data.length}`);

  return (
    <StyledNumberSection>
      <h2 className="text-white text-xl font-medium pb-8 tracking-wide uppercase">Active Phone Numbers</h2>
      {
        <Table
          setTableData={setTableData}
          columns={columns}
          data={data}
          fetchData={fetchData}
          loading={loading}
          pageCount={pageCount}
          hasCheckBox={false}
          columnId="Phone Number"
        />
      }
    </StyledNumberSection>
  );
}

export default Section1