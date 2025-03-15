
import { IoDocuments } from "react-icons/io5";
import { MdBarChart, MdDashboard } from "react-icons/md";
import { FiMenu } from "react-icons/fi"
import { columnsDataCheck } from "./variables/columnsData";

import Widget from "components/widget/Widget";
import CheckTable from "views/admin/dashboard/components/CheckTable";
import tableDataCheck from "./variables/tableDataCheck.json";

const Dashboard = () => {
  return (
    <div>
      {/* Card widget */}

      <div class="mt-3 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 3xl:grid-cols-4">
        <Widget
          icon={<MdBarChart className="h-7 w-7" />}
          title={"Per Day Collections"}
          subtitle={"$340.5"}
        />
        <Widget
          icon={<IoDocuments className="h-6 w-6" />}
          title={"Current Month Till Date"}
          subtitle={"$642.39"}
        />
        <Widget
          icon={<MdBarChart className="h-7 w-7" />}
          title={"Total Financial Year"}
          subtitle={"$574.34"}
        />
        <Widget
          icon={<MdDashboard className="h-6 w-6" />}
          title={"Pending Amount"}
          subtitle={"$1,000"}
        />
      </div>

      <div className="mt-5">
        <div className="w-full h-full overflow-auto">
          <CheckTable
            columnsData={columnsDataCheck}
            tableData={tableDataCheck}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
