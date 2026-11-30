import React, { useMemo, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import type { Plant } from '../types/models';

type SortableColumn = 'name' | 'exposure' | 'moisture';

const SORTABLE_COLUMNS = new Set<string>(['name', 'exposure', 'moisture']);

const COLUMNS: Array<{ id: keyof Plant; label: string }> = [
  { id: 'name', label: 'Name' },
  { id: 'exposure', label: 'Exposure' },
  { id: 'moisture', label: 'Moisture' },
  { id: 'foliage_color', label: 'Foliage Color' },
  { id: 'flowering', label: 'Flowering' },
  { id: 'flower_season', label: 'Flower Season' },
  { id: 'flower_color', label: 'Flower Color' },
  { id: 'description', label: 'Description' },
];

interface PlantDataTableProps {
  dataSource: Plant[];
  deleteText: string;
  onDelete: (id: string | number) => void;
  onEdit?: (plant: Plant) => void;
  pageSize?: number;
}

function PlantDataTable({
  dataSource,
  deleteText,
  onDelete,
  onEdit,
  pageSize = 10,
}: PlantDataTableProps): React.ReactElement {
  const [orderBy, setOrderBy] = useState<SortableColumn | null>(null);
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | number | null>(
    null
  );
  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [activeRow, setActiveRow] = useState<Plant | null>(null);

  const handleSort = (columnId: SortableColumn) => {
    if (orderBy === columnId) {
      setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setOrderBy(columnId);
      setOrder('asc');
    }
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
    row: Plant
  ) => {
    setMenuAnchorEl(event.currentTarget);
    setActiveRow(row);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
    setActiveRow(null);
  };

  const handleEditClick = () => {
    if (activeRow && onEdit) {
      onEdit(activeRow);
    }
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    if (activeRow) {
      setConfirmDeleteId(activeRow.id);
    }
    handleMenuClose();
  };

  const sortedRows = useMemo(() => {
    if (!orderBy) return dataSource;
    return [...dataSource].sort((a, b) => {
      const aVal = a[orderBy] || '';
      const bVal = b[orderBy] || '';
      const cmp = String(aVal).localeCompare(String(bVal));
      return order === 'asc' ? cmp : -cmp;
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
                      direction={orderBy === col.id ? order : 'asc'}
                      onClick={() => handleSort(col.id as SortableColumn)}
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
                <TableCell>{row.flowering ? 'Yes' : 'No'}</TableCell>
                <TableCell>{row.flower_season}</TableCell>
                <TableCell>{row.flower_color}</TableCell>
                <TableCell>{row.description}</TableCell>
                <TableCell>
                  <IconButton
                    aria-label="plant actions"
                    size="small"
                    onClick={(event) => handleMenuOpen(event, row)}
                  >
                    <MoreHorizIcon />
                  </IconButton>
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
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditClick} sx={{ fontSize: '0.875rem' }}>
          Edit
        </MenuItem>
        <MenuItem
          onClick={handleDeleteClick}
          sx={{ color: 'error.main', fontSize: '0.875rem' }}
        >
          Delete
        </MenuItem>
      </Menu>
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

export default PlantDataTable;
