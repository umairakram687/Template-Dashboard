import { LoadingButton, TabContext, TabList, TabPanel } from '@mui/lab';

import { Box, Stack, Tab } from '@mui/material';
import React, { useState } from 'react';
import { DashboardContent } from 'src/layouts/dashboard';
import Header from 'src/layouts/components/header';
import AddDialog from 'src/components/shared/custom-add-dialog';
import { usePostcmsCreate } from 'src/hooks/api/use-post-cms-create';
import { useGetcmsAll } from 'src/hooks/api/use-get-cms-all';
import { cmsColumnType } from 'src/types';
import { Model } from './sections/model';

const CMSView = () => {
  const { mutate } = usePostcmsCreate();
  const [selectedtab, setSelectedTab] = useState('Ethnicity');
  const [value, setValue] = React.useState('0');
  const [page, setPage] = useState(1);
  const [IsAddOpen, setIsAddOpen] = useState(false);

  const clickedHandle = (ActiveLablevalue: React.SetStateAction<string>) => {
    setSelectedTab(ActiveLablevalue);
  };
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [label, setLabel] = useState('Ethnicity');
  const [DialogueValue, setDialogueValue] = React.useState('');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    setLabel(tabHeadData[Number(newValue)].label);
  };
  const handleColumns = (_label: string) => [
    { id: 'id', label: 'ID' },
    { id: '', label: [_label] },
    {
      id: 'action',
      label: (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: '0px' }}>
          <LoadingButton
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              p: '10px 30px',
              fontSize: '14px',
              borderColor: 'primary.main',
              fontWeight: '600',
              ':hover': {
                backgroundColor: 'primary.main',
              },
            }}
            onClick={() => setIsAddOpen(true)}
          >
            Add New
          </LoadingButton>
        </Box>
      ),
    },
  ];

  const vars = { modelName: selectedtab, page };
  const { data: userdata, isLoading } = useGetcmsAll(vars);
  const data = userdata;
 

  const addValues = label.replace(/ /g, '');
  const onSubmit = () => {
    const values = {
      modelName: addValues === 'Additionals' ? 'Smoking': addValues,
      [addValues === 'Hobbies' ? 'name' : 'label']: DialogueValue,
    };
    mutate(values);

    setIsAddOpen(false);
  };

  const tabHeadData = [
    { id: 'Ethnicity', label: 'Ethnicity' },
    { id: 'Religion', label: 'Religion' },
    { id: 'PoliticalAffiliation', label: 'Political Affiliation' },
    { id: 'AnnualIncome', label: 'Annual Income' },
    { id: 'BodyType', label: 'Body Type' },
    { id: 'Education', label: 'Education' },
    { id: 'SexualOrientation', label: 'Sexual Orientation' },
    { id: 'Hobbies', label: 'Hobbies' },
    { id: 'Smoking', label: 'Additionals' },
  
  ];

  const PropsData = (column: cmsColumnType) => ({
    setPage,
    page,
    modelName: label,
    columns: handleColumns(column?.label ?? ''),
    data,
    isLoading,
    rowsPerPage,
    setRowsPerPage,
  });

  return (
    <DashboardContent>
      <Stack spacing={0.8}>
        <Header
          title="Content Managment System"
          subTitle="Create, read, update and delete profile drop downs from here."
        />

        <TabContext value={value}>
          <Box
            sx={{
              borderBottom: 1,
              width: { lg: '94%', xs: '100%' },
              backgroundColor: 'grey.fade',
              border: '1px solid',
              borderRadius: '8px',
              borderColor: 'grey.lighter',
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <TabList
              onChange={handleChange}
              sx={{
                border: 'none',
                fontWeight: '800',
                width: '1300px',
                p: 0,
                m: 0,
                display: 'flex',
                flexWrap: 'wrap',

                '.MuiTabs-indicator': {
                  display: 'none',
                },
                '.MuiTabs-flexContainer': {
                  display: 'flex',
                  flexWrap: 'wrap',
                },
              }}
            >
              {tabHeadData.map((column, index) => (
                <Tab
                  disableRipple
                  key={column.id}
                  sx={{
                    fontWeight: '600',
                    fontSize: '12px',
                    letterSpacing: '0.1px',
                    px: '15px',
                    minWidth: 'sm',
                    display: 'flex',
                    justifyItems: 'flex-start',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                  }}
                  onClick={() => clickedHandle(column.id)}
                  label={column.label}
                  value={`${index}`}
                />
              ))}
            </TabList>
          </Box>

          {tabHeadData.map((column, Index) => (
            <TabPanel key={column.id} value={`${Index}`} sx={{ p: 0, pt: 1 }}>
              {selectedtab === column.id && <Model {...PropsData(column)} />}
            </TabPanel>
          ))}
        </TabContext>
      </Stack>
      {IsAddOpen && (
        <AddDialog
          title={`Add New ${label}`}
          handleChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setDialogueValue(e.target.value);
          }}
          onSubmit={onSubmit}
          open={!!IsAddOpen}
          label={`Enter ${label}`}
          handleClose={() => setIsAddOpen(false)}
        />
      )}
    </DashboardContent>
  );
};

export default CMSView;
