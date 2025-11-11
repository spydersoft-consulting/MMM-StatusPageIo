import { LogWrapper } from "../utilities/LogWrapper";
import { StatusPageService } from "./StatusPageService";

jest.mock("../utilities/LogWrapper", () => {
  return {
    LogWrapper: jest.fn().mockImplementation(() => {
      return {
        error: jest.fn().mockImplementation(),
        warn: jest.fn().mockImplementation(),
        info: jest.fn().mockImplementation(),
        log: jest.fn().mockImplementation(),
        formatMessage: jest.fn()
      };
    })
  };
});

describe("Functions in StatusPageService", function () {
  describe("StatusPageService instantiation", function () {
    it(`should create a StatusPageService instance`, function () {
      const service = new StatusPageService(
        {
          pageId: "123",
          updateInterval: 1000,
          componentsToIgnore: []
        },
        new LogWrapper("TEST", undefined)
      );

      expect(service).toBeDefined();
      expect(service.dataConfig.pageId).toBe("123");
    });
  });
});
