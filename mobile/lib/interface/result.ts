import { Application } from "./application";
import { Booking } from "./booking";
import { Branch } from "./branch";
import { Category } from "./category";
import { DeviceSession } from "./deviceSession";
import { Permission } from "./permission";
import { Product } from "./product";
import { Role } from "./role";
import { Service } from "./service";
import { Survey } from "./survey";
import { User } from "./user";

export interface UserData {
  data: {
    edges: [
      {
        node: User;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface DeviceSessionData {
  data: {
    edges: [{ node: DeviceSession; cursor: string }];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface ApplicationData {
  data: {
    edges: [
      {
        node: Application;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface SurveyData {
  data: {
    edges: [
      {
        node: Survey;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface BookingData {
  data: {
    edges: {
      node: Booking;
      cursor: string;
    }[];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface BookIDData {
  data: Booking;
}

export interface ProductData {
  data: {
    edges: [
      {
        node: Product;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface BranchData {
  data: {
    edges: [
      {
        node: Branch;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface RoleData {
  data: {
    edges: [
      {
        node: Role;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface ServiceData {
  data: {
    edges: [
      {
        node: Service;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface CategoryData {
  data: {
    edges: [
      {
        node: Category;
        cursor: string;
      },
    ];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    totalCount: number;
  };
}

export interface PermissionData {
  data: {
    role_id: string;
    Permission: Permission[];
  };
}
