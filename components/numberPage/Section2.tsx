import { showSuccessToast } from "@/utils/utilityFunctions";
import Table from "../Table";
import { StyledNumberSection } from "./styles";
import { useState, useRef, useMemo, useCallback } from "react";
import { ACTIVE_PHONE_NUMBER_COLUMNS } from "@/constants/table/columns";
import { FetchDataProps, SetTableDataProps } from "@/types/component";
import Button from "../Button";

const Section2 = () => {
  const [dataCache, setDataCache] = useState<[]>([]);
  const [data, setData] = useState<[]>([]);
  const [loading, setLoading] = useState(false);
  const [delLoading, setDelLoading] = useState(false);
  const [pageCount, setPageCount] = useState(0);
  const [selectedNums, setSelectedNums] = useState<any>([]); //Sids of selected nos to delete
  const fetchIdRef = useRef(0);

  const columns = useMemo(
    () => ACTIVE_PHONE_NUMBER_COLUMNS,
    []
  );

  const setTableData = useCallback(({ data, pageSize, pageIndex }: SetTableDataProps) => {
    const startRow = pageSize * pageIndex;
    const endRow = startRow + pageSize;
    setData(data);
    setLoading(false);
  }, [])

  const fetchData = useCallback(
    async ({ pageSize, pageIndex }: FetchDataProps) => {
      debugger;
      console.log(
        `Page & Size ${pageIndex} ${pageSize} && Cache: ${dataCache.length}`
      );

      // Give this fetch an ID
      const fetchId = ++fetchIdRef.current;
      setLoading(true);

      if (dataCache.length > 0) {
        console.log(`setting from cache...`);

        setTableData({ data: dataCache, pageSize, pageIndex });
        
      } else if (fetchId == fetchIdRef.current) {
      
        let url = `/api/activeNums?pageNum=${pageIndex}&pSize=${pageSize}`;

        await fetch(url)
          .then((res) => res.json())
          .then((data) => {
            console.log(`Response Front: ${JSON.stringify(data)}`);

            setDataCache(data["numbersList"]);
            setPageCount(Math.ceil(data["numbersList"].length / pageSize));

            showSuccessToast(data["result"]);
            setTableData({ data: data["numbersList"], pageSize, pageIndex });
          });
      }
    },

    [dataCache]
  );

  const selectNums = useCallback(({ selectedFlatRows }: any) => {
    const selNums: any[] = [];
    selectedFlatRows.forEach((d: any) => {
      // console.log(`Each selection: ${d.original.phoneNumber}`);

      selNums.push(d.original);
    });

    setSelectedNums(selNums);
    console.log(`log: selectedFlatRows.length ${selectedFlatRows.length}`);
  }, []);
  // console.log(`log: selected nums Sids: ${selectedNums}`);

  const deleteNums = async () => {
    setDelLoading(true);

    let url = `/api/deleteNums`;

    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        numbers: selectedNums,
      }),
    })
      .then((res) => res.json())
      .then(async (data) => {
        console.log(`Response Front: ${JSON.stringify(data)}`);
        showSuccessToast(data["result"]);

        setDelLoading(false);
        setSelectedNums([]);
        setDataCache([]);
        setData([]);

        await fetchData({ pageSize: 10, pageIndex: 0 });
      });
  };

  return (
    <StyledNumberSection>
      <div className="flex justify-center items-start my-2">
        <Button
          title="Delete Selected Numbers"
          onClick={deleteNums}
          isLoading={delLoading}
          disabled={selectedNums.length === 0}
          className="py-2 px-2 md:py-2 rounded-lg w-auto bg-transparent text-white text-sm cursor-pointer shadow-custom hover:bg-primary"
        />
      </div>

      {
        <Table
          setTableData={setTableData}
          columns={columns}
          data={data}
          fetchData={fetchData}
          loading={loading}
          pageCount={pageCount}
          hasCheckBox={true}
          selectNums={selectNums}
          columnId="Phone Number"
        />
      }
    </StyledNumberSection>
  );
};

export default Section2