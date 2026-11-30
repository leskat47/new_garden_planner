import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from "@mui/material";

const SORTABLE_COLUMNS = new Set(["name", "exposure", "moisture"]);

const COLUMNS = [
  { id: "name", label: "Name" },
  { id: "exposure", label: "Exposure" },
  { id: "moisture", label: "Moisture" },
  { id: "foliage_color", label: "Foliage Color" },
  { id: "flowering", label: "Flowering" },
  { id: "flower_season", label: "Flower Season" },
  { id: "flower_color", label: "Flower Color" },
  { id: "description", label: "Description" },
];

function PlantDataTable({ dataSource, deleteText, onDelete, pageSize = 10 }) {
  const [orderBy, setOrderBy] = useState(null);
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleSort = (columnId) => {
    if (orderBy === columnId) {
      setOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setOrderBy(columnId);
      setOrder("asc");
    }
  };

  const sortedRows = useMemo(() => {
    if (!orderBy) return dataSource;
    return [...dataSource].sort((a, b) => {
      const aVal = a[orderBy] || "";
      const bVal = b[orderBy] || "";
      const cmp = String(aVal).localeCompare(String(bVal));
      return order === "asc" ? cmp : -cmp;
    });
  }, [dataSource, orderBy, order]);

  const paginatedRows = useMemo(() => {
    const start = page * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, page, pageSize]);

  const handleConfirmDelete = () => {
    if (confirmDeleteId !== null) {
      onDelete(confirmDeleteId);
      setConfirmDeleteId(null);
    }
  };

  return (
    <Paper>
      <TableContainer>
        <Table className="table-striped-rows">
          <TableHead>
            <TableRow>
              {COLUMNS.map((col) => (
                <TableCell key={col.id}>
                  {SORTABLE_COLUMNS.has(col.id) ? (
                    <TableSortLabel
                      active={orderBy === col.id}
                      direction={orderBy === col.id ? order : "asc"}
                      onClick={() => handleSort(col.id)}
                    >
                      {col.label}
                    </TableSortLabel>
                  ) : (
                    col.label
                  )}
                </TableCell>
              ))}
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRows.map((row) => (
              <TableRow key={row.key || row.id}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.exposure}</TableCell>
                <TableCell>{row.moisture}</TableCell>
                <TableCell>{row.foliage_color}</TableCell>
                <TableCell>{row.flowering ? "Yes" : "No"}</TableCell>
                <TableCell>{row.flower_season}</TableCell>
                <TableCell>{row.flower_color}</TableCell>
                <TableCell>{row.description}</TableCell>
                <TableCell>
                  <Button
                    color="error"
                    size="small"
                    onClick={() => setConfirmDeleteId(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={sortedRows.length}
        page={page}
        onPageChange={(_e, newPage) => setPage(newPage)}
        rowsPerPage={pageSize}
        rowsPerPageOptions={[pageSize]}
      />
      <Dialog
        open={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>{deleteText}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteId(null)}>No</Button>
          <Button color="error" onClick={handleConfirmDelete}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

PlantDataTable.propTypes = {
  dataSource: PropTypes.array.isRequired,
  deleteText: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  pageSize: PropTypes.number,
};

export default PlantDataTable;
