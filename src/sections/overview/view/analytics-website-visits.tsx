/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import type { CardProps } from '@mui/material/Card';

import type { ChartOptions } from 'src/components/chart';

import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';

import { Chart, useChart } from 'src/components/chart';
import { Box, Typography } from '@mui/material';
import { background } from 'src/theme/core';
import { color } from '@mui/system';

// ----------------------------------------------------------------------

type Props = CardProps & {
  title?: string;
  subheader?: string;
  chart: {
    colors?: string[];
    categories?: string[];
    series: {
      name: string;
      data: number[];
    }[];
    options?: ChartOptions;
  };
};

export function AnalyticsWebsiteVisits({ title, subheader, chart, ...other }: Props) {
  const theme = useTheme();

  const chartColors = chart.colors ?? [theme.palette.primary.main];

  const chartOptions = useChart({
    colors: chartColors,

    plotOptions: {
      bar: {
        borderRadius: 6,
        borderRadiusApplication: 'around',
        horizontal: false,
        columnWidth: '13px',
      },
    },
    grid: {
      show: false,
      borderColor: 'grey.lighter',
    },
    stroke: {
      width: 0,
      colors: ['transparent'],
    },
    xaxis: {
      categories: chart.categories,
      labels: {
        style: {
          fontSize: '12px',
        },
      },
      axisBorder: {
        show: true,
      },
    },
    yaxis: {
      labels: {
        formatter: (value) => `$${value ? `${value?.toFixed(0)}` : '0'}`,
        style: {
          fontSize: '12px',
        },
      },
      axisBorder: {
        show: true,
      },
    },

    tooltip: {
      enabled: true,
      shared: false,
      intersect: false,
      style: {
        fontSize: '12px',
      },
      y: {
        formatter: (value) => `$${value?.toFixed(2)}`,
      },
      fixed: {
        enabled: true,
        position: 'topRight',
        offsetX: 0,
        offsetY: -10,
      },
    },
    responsive: [
      {
        breakpoint: 599,
        options: {
          plotOptions: {
            bar: {
              borderRadius: 5,
              borderRadiusApplication: 'around',
              horizontal: false,
              columnWidth: '10px',
            },
          },
        },
      },
      {
        breakpoint: 767,
        options: {
          plotOptions: {
            bar: {
              borderRadius: 5,
              borderRadiusApplication: 'around',
              horizontal: false,
              columnWidth: '10px',
            },
          },
        },
      },
      {
        breakpoint: 890,
        options: {
          plotOptions: {
            bar: {
              borderRadius: 5,
              borderRadiusApplication: 'around',
              horizontal: false,
              columnWidth: '12px',
            },
          },
        },
      },
    ],

    ...chart.options,
  });

  return (
    <Card {...other} sx={{ border: '1px solid', borderColor: 'grey.lighter', boxShadow: 'none' }}>
      <Box component="div" padding="20px 12px 0px 20px">
        <Box
          sx={{
            borderBottom: '1px solid',
            borderColor: theme.palette.grey[300],
            paddingBottom: '15px',
            fontSize: '30px',
            fontWeight: '600',
            color: theme.palette.primary.main,
          }}
        >
          <Typography variant="h3">{title}</Typography>
        </Box>
      </Box>

      <Chart
        type="bar"
        series={chart.series}
        options={chartOptions}
        height={300}
        borderRadius={90}
      />
    </Card>
  );
}
